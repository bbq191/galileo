/**
 * 生产环境拒绝缺失和公开示例密钥；合法密钥仍走原来的算法。
 */
import { afterEach, describe, expect, it, jest } from '@jest/globals';
import CryptoJS from 'crypto-js';
import { decryptPassword, encryptPassword } from '@/lib/database/encryption';
import { EncryptionManager, decryptPassword as decryptStoredSecret, encryptPassword as encryptStoredSecret } from '@/lib/security/encryption';
import { PUBLIC_ENCRYPTION_KEY_VALUES } from '@/lib/security/encryption-key-policy';

const ORIGINAL_ENV = process.env.NODE_ENV;
const ORIGINAL_DB_KEY = process.env.DATABASE_ENCRYPTION_KEY;
const ORIGINAL_APP_KEY = process.env.ENCRYPTION_KEY;
const LEGITIMATE = 'independent-shop-key-not-from-the-repo-example';

function setNodeEnv(value: string | undefined) {
  (process.env as Record<string, string | undefined>).NODE_ENV = value;
}

afterEach(() => {
  setNodeEnv(ORIGINAL_ENV);
  if (ORIGINAL_DB_KEY === undefined) delete process.env.DATABASE_ENCRYPTION_KEY;
  else process.env.DATABASE_ENCRYPTION_KEY = ORIGINAL_DB_KEY;
  if (ORIGINAL_APP_KEY === undefined) delete process.env.ENCRYPTION_KEY;
  else process.env.ENCRYPTION_KEY = ORIGINAL_APP_KEY;
});

describe('数据源口令加密的生产边界', () => {
  it('生产环境缺少密钥或仍为公开示例/开发默认值时拒绝', () => {
    setNodeEnv('production');
    delete process.env.DATABASE_ENCRYPTION_KEY;
    expect(() => encryptPassword('fixture')).toThrow(/DATABASE_ENCRYPTION_KEY/);

    for (const placeholder of PUBLIC_ENCRYPTION_KEY_VALUES) {
      process.env.DATABASE_ENCRYPTION_KEY = placeholder;
      expect(() => encryptPassword('fixture')).toThrow(/DATABASE_ENCRYPTION_KEY/);
      expect(() => decryptPassword('opaque')).toThrow(/DATABASE_ENCRYPTION_KEY/);
    }
  });

  it('生产环境的合法密钥可往返，密文仍是 CryptoJS 口令格式', () => {
    setNodeEnv('production');
    process.env.DATABASE_ENCRYPTION_KEY = LEGITIMATE;
    const encrypted = encryptPassword('fixture-secret');

    expect(encrypted.startsWith('U2FsdGVkX1')).toBe(true);
    expect(decryptPassword(encrypted)).toBe('fixture-secret');
    expect(CryptoJS.AES.decrypt(encrypted, LEGITIMATE).toString(CryptoJS.enc.Utf8)).toBe('fixture-secret');
  });

  it('非生产缺少密钥时仍使用原来的开发默认值，不改动开发密文', () => {
    setNodeEnv('test');
    delete process.env.DATABASE_ENCRYPTION_KEY;
    jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    const encrypted = encryptPassword('fixture-secret');
    expect(decryptPassword(encrypted)).toBe('fixture-secret');
    expect(
      CryptoJS.AES.decrypt(encrypted, PUBLIC_ENCRYPTION_KEY_VALUES[0]).toString(CryptoJS.enc.Utf8)
    ).toBe('fixture-secret');
  });
});

describe('空串口令的生产边界', () => {
  it('生产环境空串仍先拒绝缺失或公开示例密钥', () => {
    setNodeEnv('production');
    delete process.env.DATABASE_ENCRYPTION_KEY;
    expect(() => encryptPassword('')).toThrow(/DATABASE_ENCRYPTION_KEY/);
    expect(() => decryptPassword('')).toThrow(/DATABASE_ENCRYPTION_KEY/);

    for (const placeholder of PUBLIC_ENCRYPTION_KEY_VALUES) {
      process.env.DATABASE_ENCRYPTION_KEY = placeholder;
      expect(() => encryptPassword('')).toThrow(/DATABASE_ENCRYPTION_KEY/);
      expect(() => decryptPassword('')).toThrow(/DATABASE_ENCRYPTION_KEY/);
    }
  });

  it('生产环境合法密钥下空串加解密都返回空串', () => {
    setNodeEnv('production');
    process.env.DATABASE_ENCRYPTION_KEY = LEGITIMATE;
    expect(encryptPassword('')).toBe('');
    expect(decryptPassword('')).toBe('');
  });

  it('非生产环境缺少密钥时空串仍是空串', () => {
    setNodeEnv('test');
    delete process.env.DATABASE_ENCRYPTION_KEY;
    expect(encryptPassword('')).toBe('');
    expect(decryptPassword('')).toBe('');
  });
});

describe('EncryptionManager 的生产边界', () => {
  it('生产环境缺少 ENCRYPTION_KEY 或使用公开默认值时拒绝，且不生成密文', () => {
    setNodeEnv('production');
    delete process.env.ENCRYPTION_KEY;
    expect(() => new EncryptionManager()).toThrow(/ENCRYPTION_KEY/);
    for (const placeholder of PUBLIC_ENCRYPTION_KEY_VALUES) {
      expect(() => new EncryptionManager({ key: placeholder })).toThrow(/ENCRYPTION_KEY/);
    }
  });

  it('生产环境的合法密钥仍是 AES-256-GCM 三段十六进制', () => {
    setNodeEnv('production');
    const manager = new EncryptionManager({ key: LEGITIMATE });
    const encrypted = manager.encryptString('fixture-secret');
    const parts = encrypted.split(':');

    expect(parts).toHaveLength(3);
    expect(parts.every((part) => /^[0-9a-f]+$/.test(part))).toBe(true);
    expect(manager.decryptString(encrypted)).toBe('fixture-secret');
  });

  it('非生产缺少密钥时仍能用原开发默认值往返', () => {
    setNodeEnv('test');
    delete process.env.ENCRYPTION_KEY;
    jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    const manager = new EncryptionManager();
    const encrypted = manager.encryptString('fixture-secret');
    expect(manager.decryptString(encrypted)).toBe('fixture-secret');
  });
});

describe('decryptPassword 导出', () => {
  const legacyPlain = 'legacy-plain-record';

  it('生产环境缺少密钥或使用公开示例值时抛错，不返回原文或空串', () => {
    setNodeEnv('production');
    delete process.env.ENCRYPTION_KEY;
    expect(() => decryptStoredSecret('opaque-ciphertext')).toThrow(/ENCRYPTION_KEY/);

    for (const placeholder of PUBLIC_ENCRYPTION_KEY_VALUES) {
      process.env.ENCRYPTION_KEY = placeholder;
      expect(() => decryptStoredSecret('opaque-ciphertext')).toThrow(/ENCRYPTION_KEY/);
    }
  });

  it('生产环境的合法密文可以往返', () => {
    setNodeEnv('production');
    process.env.ENCRYPTION_KEY = LEGITIMATE;
    const encrypted = encryptStoredSecret('fixture-secret');
    expect(decryptStoredSecret(encrypted)).toBe('fixture-secret');
    expect(encrypted.split(':')).toHaveLength(3);
  });

  it('生产环境对错误密钥和损坏密文抛错，不把输入当结果', () => {
    setNodeEnv('production');
    process.env.ENCRYPTION_KEY = LEGITIMATE;
    const encrypted = encryptStoredSecret('fixture-secret');
    process.env.ENCRYPTION_KEY = `${LEGITIMATE}-other`;

    expect(() => decryptStoredSecret(encrypted)).toThrow(/解密失败/);
    process.env.ENCRYPTION_KEY = LEGITIMATE;
    expect(() => decryptStoredSecret(`${encrypted}ff`)).toThrow();
    expect(() => decryptStoredSecret(legacyPlain)).toThrow();
  });

  it('非生产环境仍可读开发默认密钥的密文，也无法识别的旧明文按原样返回', () => {
    setNodeEnv('test');
    delete process.env.ENCRYPTION_KEY;
    jest.spyOn(console, 'warn').mockImplementation(() => undefined);

    const encrypted = encryptStoredSecret('fixture-secret');
    expect(decryptStoredSecret(encrypted)).toBe('fixture-secret');
    expect(decryptStoredSecret(legacyPlain)).toBe(legacyPlain);
  });
});
