# 通用化与脱敏准备

- Task ID: 2026-11-19-generalize-sanitize
- 负责 bot: galileo
- 状态: verified
- 执行方: 任务分支开发，已合入 main
- 分支: cursor/generalize-sanitize-3629（已合入 main）
- 更新时间: 2026-12-01T10:24+08:00
- 引用: 第一阶段只读盘点；未入库的剩余补丁见 `2026-12-01-remaining-sanitize`

## 当前状态

主体已于 2026-11-19 以 `8855c72` 合入 main，对应 PR #1 已关闭。针对 `653434e` 的只读二审已完成：两项原阻断在静态复核中关闭。用户已于 2026-12-01 最终验收，本单改为 verified。

原先生成但未入库的补充补丁（生产环境对空串仍先检查密钥、脚本权限检查的可移植性、手册中的密钥更换措辞、依赖许可证未知项按 lockfile 回填）不再作为本单未完成项，另见 `2026-12-01-remaining-sanitize`。

## 范围

1. 用一套虚构零售示例替换种子、schema 注释、产品教学示例和测试夹具。保留提示词导出、SQL 生成管道、元数据模型、鉴权、SQL 校验，以及 `ENABLE_BUSINESS_RULES` 默认关闭。
2. 两处加密模块在生产环境拒绝缺失密钥和仓库中的公开示例/开发默认值。合法密钥仍使用原来的算法和密文格式。不附带重加密迁移。
3. 更新开发/部署说明、虚构示例用法、鉴权与 SQL 校验限制，修正失效文档索引和 README 技术栈。基于 lockfile 记录依赖许可证声明。

不做：不合并、不发版、不部署、不改仓库可见性、不加项目许可证、不改写历史、不删除既有 `.dev/tasks`、`AGENTS.md` 或 notify-afu。合并已由用户确认后完成；上列其余不做项仍成立。

## 验收标准

- [x] 教学示例改为虚构零售域；扫描范围内不再保留旧的机构后缀和旧库表标识。计数测试失败时只报告次数
- [x] 提示词导出、生成管道、元数据模型和业务规则默认关闭仍然保留
- [x] 生产环境对缺失和公开示例加密密钥失败；非生产仍可使用原来的开发默认值；合法密钥可往返
- [x] MariaDB 10.4 账号示例在缺少操作者配置时失败，拒绝通配主机、系统库和弱口令；直接执行 SQL 文件不会授权
- [x] README 与手册中的技术栈和失效索引已更新；依赖清单标明未知项
- [x] 只读二审
- [x] 用户最终验收

## 二审返工

针对初次审查指出的两项阻断，只处理这两项：

- 生产环境的便捷解密不再把密钥或密文错误吞掉后返回原文。非生产环境仍可把无法识别的旧明文原样返回。没有重加密，也没有删除数据。用旧默认密钥加密过的记录，要由操作者自行导出后再用新密钥加密。
- 账号脚本不再拼接会随 sql_mode 改变含义的转义。反斜杠、引号和 shell 元字符直接拒绝。主机通配 `%`、`*`、`_` 拒绝。没有连接 MariaDB 实库，服务端是否接受最终语句仍未核实。

建议项（跨平台 stat、密钥长度、作者注释、依赖升级）没有做。

## 结果

- 公开性：实施前只读查询仓库对象，`private=true`，`visibility=private`。推送前会再查一次。
- 运行环境：fnm 安装 Node v22.23.5 后执行 `npm ci`。lockfile 1153 个已解析包都有 integrity，`npm ci` 按这些哈希安装。这不是发布者签名证明。安装脚本包为 Prisma、esbuild、tree-sitter、parcel watcher、unrs-resolver 等构建工具；`package.json` 的 `allowScripts` 不被 npm 10 强制执行。
- 提交（相对 `73a8953954398ef8834ee2b3fbd8ec70c7680365`）：
  - `d3bc568` feat(examples): 将教学示例换成虚构零售域
  - `f45daf3` fix(security): 生产环境拒绝公开的加密示例密钥
  - `5742d80` fix(db): MariaDB 账号示例在缺少配置时失败关闭
  - `20cefd6` docs(manual): 同步技术栈、示例用法和依赖许可证清单
- 测试：带出站拦截的 `npx jest --watchman=false --runInBand` 为 379 passed。其中 Deepseek 用例 mock 了 `fetch`。新增一致性、加密生产和 MariaDB 脚本用例通过。
- `npm run lint` 通过。`npx tsc --noEmit` 通过。
- `npm run build` 第一次在编译和静态页生成之后被 Next.js 安全提示中断，退出码 1。同一命令重试后退出码 0，并留下已知漏洞警告。构建使用的是本地占位环境变量，没有连接数据库。本次没有升级 Next.js。
- `npm ci` 报告 32 个依赖漏洞（30 moderate，2 high）。没有运行 `npm audit fix`。

## 返工验证

- 出站拦截下的定向回归：`npx jest --watchman=false --runInBand __tests__/lib/encryption-production.test.ts __tests__/scripts/mariadb-auth-example.test.ts`，14 passed。
- 返工提交：`64ce63d408cd15967d744b9750be38e4c34010ad`、`1507d937958db35d79e18020cdf392c5b2a274a7`。
- 同一拦截下的全量 `npx jest --watchman=false --runInBand`：384 passed。父进程若残留 `NODE_ENV=production`，React 测试会因生产构建缺少 `act` 失败；去掉该环境变量后全量通过。
- `npx eslint lib/security/encryption.ts __tests__/lib/encryption-production.test.ts` 通过。`npm run lint` 通过。`npx tsc --noEmit` 通过。
- 未连接 MariaDB、MySQL、Redis 或远程模型。未重加密历史数据。

## 未测

- 未运行 `db:seed`、`db:seed:business-rules`、迁移、`deploy.sh`、`user:create`
- 未连接 MySQL、Redis、Ollama 或远程模型
- MariaDB 脚本只对假的 `mysql` 客户端做了参数与 SQL 形状检查，没有对真实服务器执行
- 没有用历史密文做重加密，也没有验证已有生产数据仍能解密
- 没有做浏览器验收
- 依赖许可证有 93 条在已安装的 `package.json` 中没有可用声明，记为未知

## 发布阻断

- 代码权属和授权仍然未知。本单不授予项目许可证，也不表示可以公开
- 历史提交仍保留替换前的示例和账号脚本。工作区修改不会清除它们
- 本分支相对 main 的 diff 含有被删除的旧内容，不能把 diff、任务单或 PR 正文公开
- 既有 `.dev/tasks` 验收与审查记录保持原样，其中的环境信息仍然阻断公开
- Next.js 16.4.2 在构建时报告已知安全漏洞，本次未升级
- 依赖漏洞和未知许可证都未处理

## 审查

- 验收：主体已合入 main `8855c72`。只读二审针对 `653434e` 完成。本单曾为 done；用户已于 2026-12-01 最终验收，改为 verified。未入库补丁已另记到 `2026-12-01-remaining-sanitize`。
- 二审：针对 `653434e`（对比当时 `origin/main` `73a8953954398ef8834ee2b3fbd8ec70c7680365`）。两项原阻断在目标树源码复核中关闭：`lib/security/encryption.ts` 生产环境在 `decryptPassword` 的 catch 中重新抛出错误，不再返回原文或空串；缺失或公开示例密钥在构造时即失败。`scripts/fix-auth-mariadb-10.4.sh` 改为拒绝反斜杠、引号、通配主机和常见 shell 元字符，不再做随 `sql_mode` 改变含义的转义。建议项（脚本用 `stat -c` 的可移植性、口令拒绝提示未列出允许字符）未在本单处理。补充边界（不是原阻断回归）：`lib/database/encryption.ts` 在生产环境遇到空串时，会在检查密钥之前原样返回。审查时未独立复跑测试，未在真实 MariaDB 或不同 `sql_mode` 下执行脚本，也未在本机完成提交签名核验。这不是发布或用户验收通过。
- 合并：https://github.com/bbq191/galileo/pull/1 ，合并提交 `8855c728a2286c8359f7faadc0c18d186b6951ed`。已合并，用户已于 2026-12-01 最终验收。
