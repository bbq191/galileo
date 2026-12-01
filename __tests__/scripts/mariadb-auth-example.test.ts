/**
 * MariaDB 示例脚本在缺少操作者配置时失败，不调用 mysql。
 */
import { spawnSync } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { afterEach, describe, expect, it } from '@jest/globals';

const script = path.resolve('scripts/fix-auth-mariadb-10.4.sh');
const PASSWORD = 'Fixture-Pass-2026x';
const temps: string[] = [];
// 脚本用 node 读取 defaults 文件权限；测试的 PATH 是白名单，必须显式带上 node。
const NODE_DIR = path.dirname(process.execPath);
const BASH =
  ['/bin/bash', '/usr/bin/bash', '/usr/local/bin/bash'].find((candidate) =>
    fs.existsSync(candidate)
  ) ?? 'bash';

function scratch(prefix: string): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  temps.push(dir);
  return dir;
}

function run(env: Record<string, string>, pathPrefix?: string) {
  return spawnSync('bash', [script], {
    encoding: 'utf8',
    env: {
      PATH: pathPrefix ? `${pathPrefix}:${NODE_DIR}:/usr/bin:/bin` : `${NODE_DIR}:/usr/bin:/bin`,
      HOME: os.tmpdir(),
      ...env,
    } as unknown as NodeJS.ProcessEnv,
  });
}

afterEach(() => {
  for (const dir of temps.splice(0)) {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

describe('fix-auth-mariadb-10.4.sh', () => {
  it('缺少配置时失败，且不需要 mysql', () => {
    const result = run({});
    expect(result.status).not.toBe(0);
    expect(result.stderr).toMatch(/缺少/);
    expect(result.stdout).not.toContain(PASSWORD);
  });

  it('通配主机、短口令和系统库在调用 mysql 之前被拒绝', () => {
    const dir = scratch('galileo-auth-');
    const defaults = path.join(dir, 'client.cnf');
    fs.writeFileSync(defaults, '[client]\nuser=fixture\n', { mode: 0o600 });
    const base = {
      GALILEO_MYSQL_DEFAULTS_FILE: defaults,
      GALILEO_DB_ACCOUNT: 'example_reader',
      GALILEO_DB_HOST: 'db.example',
      GALILEO_DB_SCHEMA: 'example_shop',
      GALILEO_DB_PASSWORD: PASSWORD,
    };

    expect(run({ ...base, GALILEO_DB_HOST: '%' }).status).not.toBe(0);
    expect(run({ ...base, GALILEO_DB_HOST: 'db_example' }).status).not.toBe(0);
    expect(run({ ...base, GALILEO_DB_PASSWORD: 'short' }).status).not.toBe(0);
    expect(run({ ...base, GALILEO_DB_SCHEMA: 'mysql' }).status).not.toBe(0);
    fs.chmodSync(defaults, 0o644);
    expect(run(base).status).not.toBe(0);
  });

  it('找不到 node 时失败退出，不做任何授权', () => {
    const dir = scratch('galileo-auth-no-node-');
    const defaults = path.join(dir, 'client.cnf');
    const emptyPath = path.join(dir, 'empty-path');
    fs.mkdirSync(emptyPath);
    fs.writeFileSync(defaults, '[client]\nuser=fixture\n', { mode: 0o600 });

    const result = spawnSync(BASH, [script], {
      encoding: 'utf8',
      env: {
        PATH: emptyPath,
        HOME: os.tmpdir(),
        GALILEO_MYSQL_DEFAULTS_FILE: defaults,
        GALILEO_DB_ACCOUNT: 'example_reader',
        GALILEO_DB_HOST: 'db.example',
        GALILEO_DB_SCHEMA: 'example_shop',
        GALILEO_DB_PASSWORD: PASSWORD,
      } as unknown as NodeJS.ProcessEnv,
    });

    expect(result.status).not.toBe(0);
    expect(result.stderr).toMatch(/node/);
    expect(result.stdout).not.toContain(PASSWORD);
  });

  it('反斜杠、引号、组合输入和 shell 元字符在调用 mysql 前被拒绝', () => {
    const dir = scratch('galileo-auth-reject-');
    const defaults = path.join(dir, 'client.cnf');
    const marker = path.join(dir, 'mysql-was-called');
    const bin = path.join(dir, 'bin');
    fs.mkdirSync(bin);
    fs.writeFileSync(defaults, '[client]\nuser=fixture\n', { mode: 0o600 });
    fs.writeFileSync(path.join(bin, 'mysql'), `#!/bin/sh\ntouch "${marker}"\n`, { mode: 0o755 });
    const base = {
      GALILEO_MYSQL_DEFAULTS_FILE: defaults,
      GALILEO_DB_ACCOUNT: 'example_reader',
      GALILEO_DB_HOST: 'db.example',
      GALILEO_DB_SCHEMA: 'example_shop',
      GALILEO_DB_PASSWORD: PASSWORD,
    };
    const rejected = [
      'Fixture-Pass\\',
      "Fixture'Pass-1",
      "Abcd'\\efghij",
      'Fixture$(touch /tmp/galileo-should-not-exist)',
      'Fixture`touch`xx',
      "Fixture-Pass'; GRANT ALL ON *.* TO 'x'@'%'",
    ];

    for (const password of rejected) {
      const result = run({ ...base, GALILEO_DB_PASSWORD: password }, bin);
      expect(result.status).not.toBe(0);
      expect(fs.existsSync(marker)).toBe(false);
      expect(result.stdout).not.toContain(password);
    }
    expect(fs.existsSync('/tmp/galileo-should-not-exist')).toBe(false);
  });

  it('配置齐全时才把 SQL 交给 mysql，标准输出不含口令', () => {
    const dir = scratch('galileo-auth-ok-');
    const defaults = path.join(dir, 'client.cnf');
    const sink = path.join(dir, 'sql.txt');
    const bin = path.join(dir, 'bin');
    fs.mkdirSync(bin);
    fs.writeFileSync(defaults, '[client]\nuser=fixture\n', { mode: 0o600 });
    fs.writeFileSync(path.join(bin, 'mysql'), `#!/bin/sh\ncat > "${sink}"\n`, { mode: 0o755 });

    const result = run(
      {
        GALILEO_MYSQL_DEFAULTS_FILE: defaults,
        GALILEO_DB_ACCOUNT: 'example_reader',
        GALILEO_DB_HOST: 'db.example',
        GALILEO_DB_SCHEMA: 'example_shop',
        GALILEO_DB_PASSWORD: PASSWORD,
      },
      bin
    );

    expect(result.status).toBe(0);
    expect(result.stdout).not.toContain(PASSWORD);
    const sql = fs.readFileSync(sink, 'utf8');
    expect(sql).toContain('GRANT SELECT ON `example_shop`.*');
    expect(sql).toContain("IDENTIFIED BY");
    expect(sql.includes("@'%'")).toBe(false);
    expect(sql.includes('*.*')).toBe(false);
    expect(sql).toContain(PASSWORD);
  });
});
