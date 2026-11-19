// prisma/seeds/business-rules.ts
/**
 * 业务规则示例数据（npm run db:seed:business-rules）
 *
 * 注意：以下是虚构的「星河示例商行」零售示例（柜台、停留、到店）。表名、字段与过滤条件在开启 ENABLE_BUSINESS_RULES 前必须换成实际业务。
 * 可重复执行：有唯一约束的规则按名称跳过，业务术语按术语文本跳过已存在的条目。
 * 规则仅在 ENABLE_BUSINESS_RULES=true 时注入 SQL 生成，见 lib/business-rules/rules-context.ts。
 * 分表不在此维护：同步时自动识别为 TableShardGroup，见 lib/metadata/shard/shard-expander.ts。
 */
// Prisma 7 不再自动加载 .env，必须在导入数据库客户端之前加载
import 'dotenv/config';
import { Prisma } from '@prisma/client';
import { createPrismaClient } from '@/lib/di/factories/prisma.factory';

const prisma = createPrismaClient();

async function seedBusinessRules() {
  console.log('🌱 开始添加业务规则测试数据...');

  // 1. 业务术语映射
  console.log('📝 添加业务术语映射...');
  // 业务术语没有唯一约束，先过滤掉已存在的术语，避免重复执行时插入重复数据
  const existingTerms = new Set(
    (await prisma.businessTermMapping.findMany({ select: { term: true } })).map((t) => t.term)
  );
  const terms = await prisma.businessTermMapping.createMany({
    data: ([
      {
        term: '星河柜台',
        description: '星河示例商行的柜台分区',
        category: 'domain',
        targetType: 'condition',
        targetTable: 'ex_shop_counter',
        targetValue: JSON.stringify({
          type: 'subquery',
          condition: "org_code IN (SELECT dept_id FROM example_shop.ex_counter_directory WHERE top_name = '星河示例商行')"
        }),
        priority: 1,
        confidence: 0.95,
        usageCount: 0,
        isEnabled: true,
        examples: JSON.stringify(['查询星河柜台的数据', '星河柜台的停留情况'])
      },
      {
        term: '停留时长',
        description: '柜台停留时长指标',
        category: 'metric',
        targetType: 'column',
        targetTable: 'ex_counter_visit',
        targetColumn: 'stay_seconds',
        targetValue: JSON.stringify({
          type: 'column',
          aggregation: 'SUM',
          unit: '秒'
        }),
        priority: 2,
        confidence: 0.90,
        usageCount: 0,
        isEnabled: true
      },
      {
        term: '今天',
        description: '当天日期',
        category: 'time',
        targetType: 'condition',
        targetValue: JSON.stringify({
          type: 'date_function',
          condition: "DATE(created_at) = CURDATE()"
        }),
        priority: 3,
        confidence: 0.98,
        usageCount: 0,
        isEnabled: true,
        examples: JSON.stringify(['今天的数据', '查询今天的情况'])
      },
      {
        term: '本月',
        description: '当前月份',
        category: 'time',
        targetType: 'condition',
        targetValue: JSON.stringify({
          type: 'date_function',
          condition: "YEAR(created_at) = YEAR(CURDATE()) AND MONTH(created_at) = MONTH(CURDATE())"
        }),
        priority: 3,
        confidence: 0.98,
        usageCount: 0,
        isEnabled: true
      },
      {
        term: '活跃用户',
        description: '过去7天有到店记录的用户',
        category: 'dimension',
        targetType: 'condition',
        targetTable: 'ex_counter_visit',
        targetValue: JSON.stringify({
          type: 'subquery',
          condition: "user_id IN (SELECT DISTINCT user_id FROM ex_counter_visit WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL 7 DAY))"
        }),
        priority: 4,
        confidence: 0.85,
        usageCount: 0,
        isEnabled: true
      }
    ] as Prisma.BusinessTermMappingCreateManyInput[]).filter((t) => !existingTerms.has(t.term))
  });

  // 3. 查询模板
  console.log('📋 添加查询模板...');
  const templates = await prisma.queryTemplate.createMany({
    skipDuplicates: true,
    data: [
      {
        name: '时间范围聚合查询',
        category: 'time_series',
        naturalLanguagePattern: '查询{时间范围}的{指标}{聚合方式}',
        sqlTemplate: 'SELECT {aggregation}({metric_column}) AS result FROM {table} WHERE {time_column} BETWEEN {start_date} AND {end_date}',
        parameters: JSON.stringify({
          required: ['table', 'metric_column', 'time_column', 'aggregation', 'start_date', 'end_date'],
          optional: []
        }),
        usageCount: 0,
        avgExecutionTime: null,
        isEnabled: true,
        semanticDescription: '适用于按时间范围聚合指标的查询，如"查询本月的总停留时长"',
        examples: JSON.stringify([
          '查询本月的总停留时长',
          '统计今天的柜台数量',
          '本周的平均到店人数'
        ])
      },
      {
        name: 'TOP N 排名查询',
        category: 'ranking',
        naturalLanguagePattern: '查询{指标}最{高/低}的{N}个{维度}',
        sqlTemplate: 'SELECT {dimension}, {aggregation}({metric}) AS value FROM {table} GROUP BY {dimension} ORDER BY value {order} LIMIT {N}',
        parameters: JSON.stringify({
          required: ['table', 'dimension', 'metric', 'aggregation', 'order', 'N'],
          optional: ['where_clause']
        }),
        usageCount: 0,
        isEnabled: true,
        examples: JSON.stringify([
          '查询停留时长最长的10个柜台',
          '统计评论数最多的前5个用户'
        ])
      },
      {
        name: '多维度分组统计',
        category: 'group_by',
        naturalLanguagePattern: '按{维度1}和{维度2}统计{指标}',
        sqlTemplate: 'SELECT {dim1}, {dim2}, {aggregation}({metric}) AS value FROM {table} GROUP BY {dim1}, {dim2}',
        parameters: JSON.stringify({
          required: ['table', 'dim1', 'dim2', 'metric', 'aggregation'],
          optional: ['where_clause', 'having_clause']
        }),
        usageCount: 0,
        isEnabled: true
      },
      {
        name: '同环比计算',
        category: 'comparison',
        naturalLanguagePattern: '{指标}的{同比/环比}',
        sqlTemplate: 'SELECT current_value, previous_value, (current_value - previous_value) / previous_value * 100 AS change_rate FROM ...',
        parameters: JSON.stringify({
          required: ['table', 'metric', 'comparison_type', 'period'],
          optional: []
        }),
        usageCount: 0,
        isEnabled: true
      },
      {
        name: '明细数据查询',
        category: 'detail',
        naturalLanguagePattern: '查询{主题}的明细数据',
        sqlTemplate: 'SELECT * FROM {table} WHERE {conditions} LIMIT {limit}',
        parameters: JSON.stringify({
          required: ['table'],
          optional: ['conditions', 'limit', 'order_by']
        }),
        usageCount: 0,
        isEnabled: true
      }
    ]
  });

  // 4. 常用过滤规则
  console.log('🔍 添加常用过滤规则...');
  const filters = await prisma.commonFilter.createMany({
    skipDuplicates: true,
    data: [
      {
        name: '有效数据过滤',
        description: '过滤掉逻辑删除和无效的数据',
        targetTable: '*',
        filterCondition: 'is_deleted = 0 AND status = 1',
        autoApply: true,
        priority: 1,
        isEnabled: true
      },
      {
        name: '最近30天数据',
        description: '只查询最近30天的数据',
        targetTable: '*',
        filterCondition: 'created_at >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)',
        autoApply: false,
        priority: 3,
        isEnabled: true
      },
      {
        name: '星河柜台数据过滤',
        description: '限定查询星河柜台的数据',
        targetTable: 'ex_shop_counter',
        filterCondition: "org_code IN (SELECT dept_id FROM example_shop.ex_counter_directory WHERE top_name = '星河示例商行')",
        autoApply: false,
        priority: 2,
        isEnabled: true,
        semanticKeywords: JSON.stringify(['星河柜台', '星河示例', '示例商行'])
      }
    ]
  });

  // 5. 聚合规则
  console.log('📊 添加聚合规则...');
  const aggregations = await prisma.aggregationRule.createMany({
    skipDuplicates: true,
    data: [
      {
        name: '停留时长汇总',
        metricName: '停留时长',
        sourceTable: 'ex_counter_visit',
        sourceColumn: 'stay_seconds',
        aggregationFunction: 'SUM',
        unit: '秒',
        isEnabled: true,
        semanticDescription: '停留时长需要对所有记录求和'
      },
      {
        name: '平均停留时长',
        metricName: '平均停留时长',
        sourceTable: 'ex_counter_visit',
        sourceColumn: 'stay_seconds',
        aggregationFunction: 'AVG',
        unit: '秒',
        isEnabled: true
      },
      {
        name: '到店人数统计',
        metricName: '到店人数',
        sourceTable: 'ex_counter_visit',
        sourceColumn: 'user_id',
        aggregationFunction: 'COUNT_DISTINCT',
        unit: '人',
        isEnabled: true,
        semanticDescription: '到店人数需要对user_id去重计数'
      },
      {
        name: '柜台数量',
        metricName: '柜台数量',
        sourceTable: 'ex_shop_counter',
        sourceColumn: 'counter_id',
        aggregationFunction: 'COUNT_DISTINCT',
        unit: '个',
        isEnabled: true
      }
    ]
  });

  console.log('✅ 业务术语映射:', terms.count);
  console.log('✅ 查询模板:', templates.count);
  console.log('✅ 常用过滤规则:', filters.count);
  console.log('✅ 聚合规则:', aggregations.count);
  console.log('🎉 测试数据添加完成！');
}

seedBusinessRules()
  .catch((e) => {
    console.error('❌ 种子数据添加失败:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
