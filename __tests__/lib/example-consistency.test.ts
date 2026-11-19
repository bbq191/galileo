/**
 * 教学示例使用同一套虚构零售域，并确认敏感模式计数为 0。
 * 失败时只报告次数，不输出命中文本。
 */
import fs from 'fs';
import path from 'path';
import { describe, expect, it } from '@jest/globals';
import { isFeatureEnabled } from '@/lib/feature-flags';
import {
  BUSINESS_RULES_PROMPT,
  FEW_SHOT_EXAMPLES_PROMPT,
  SQL_GENERATION_SYSTEM_PROMPT,
} from '@/lib/sql/generator/prompts/sql-prompts';
import { INTENT_SYSTEM_PROMPT } from '@/lib/nlp/prompts/intent-prompts';

const ROOT = process.cwd();
const SCANNED = [
  'prisma/seeds/business-rules.ts',
  'prisma/seeds/verify-business-rules.ts',
  'prisma/schema.prisma',
  'prisma/schema-business-rules.prisma',
  'lib/sql/generator/prompts/sql-prompts.ts',
  'lib/sql/generator/sql-generator.ts',
  'lib/nlp/prompts/intent-prompts.ts',
  'lib/nlp/entity-resolver.ts',
  'lib/nlp/intent-recognizer.ts',
  'lib/nlp/query-domain-inferencer.ts',
  'lib/business-rules/business-rules-engine.ts',
  '__tests__/lib/business-rules.test.ts',
  '__tests__/lib/sql-validator.test.ts',
  '__tests__/lib/sql-generator.test.ts',
  '__tests__/lib/query-orchestrator.test.ts',
  'scripts/fix-auth-mariadb-10.4.sql',
  'scripts/fix-auth-mariadb-10.4.sh',
  'manual/launch-checklist.md',
];

const piece = (...parts: string[]) => parts.join('');
const PATTERNS: Array<[string, RegExp]> = [
  ['legal-suffix', new RegExp(`${piece('有限', '公司')}|${piece('股份', '有限')}`, 'g')],
  ['industry', new RegExp([piece('寿', '险'), piece('人', '寿'), piece('保', '险')].join('|'), 'g')],
  ['old-schema', new RegExp([piece('tb_', 'live_'), 'openser\\.', piece('live_', 'temporary'), piece('db_', 'live'), piece('life_', 'insurance')].join('|'), 'g')],
  ['live-domain', new RegExp(piece('直', '播'), 'g')],
];

function count(text: string, pattern: RegExp): number {
  return text.match(pattern)?.length ?? 0;
}

describe('虚构示例一致性', () => {
  it('提示词导出仍在，并使用虚构零售库表', () => {
    expect(SQL_GENERATION_SYSTEM_PROMPT).toContain('ex_shop_counter');
    expect(SQL_GENERATION_SYSTEM_PROMPT).toContain('example_shop');
    expect(FEW_SHOT_EXAMPLES_PROMPT).toContain('{examples}');
    expect(BUSINESS_RULES_PROMPT).toContain('{business_terms}');
    expect(INTENT_SYSTEM_PROMPT).toContain('ex_shop_counter');
  });

  it('业务规则开关默认关闭', () => {
    delete process.env.ENABLE_BUSINESS_RULES;
    expect(isFeatureEnabled('businessRules')).toBe(false);
    const example = fs.readFileSync(path.join(ROOT, '.env.example'), 'utf8');
    expect(example).toMatch(/ENABLE_BUSINESS_RULES=false/);
  });

  it('种子使用星河示例商行，扫描范围内敏感模式计数为 0', () => {
    const seed = fs.readFileSync(path.join(ROOT, 'prisma/seeds/business-rules.ts'), 'utf8');
    expect(seed).toContain('星河示例商行');
    expect(seed).toContain('ex_shop_counter');
    expect(seed).toContain('ex_counter_visit');

    for (const rel of SCANNED) {
      const text = fs.readFileSync(path.join(ROOT, rel), 'utf8');
      for (const [name, pattern] of PATTERNS) {
        const hits = count(text, pattern);
        if (hits !== 0) {
          throw new Error(`${rel} ${name} count=${hits}`);
        }
      }
    }
  });
});
