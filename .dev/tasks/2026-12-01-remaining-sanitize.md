# 通用化剩余补丁

- Task ID: 2026-12-01-remaining-sanitize
- 负责 bot: galileo
- 状态: verified
- 执行方: box-agent（已合入 main）
- 分支: feat/remaining-sanitize（已合入 main）
- 更新时间: 2026-12-01T10:24+08:00
- 引用: 2026-11-19-generalize-sanitize

## 需求原文

> 改成 done，过时字段一并更新，剩余补丁另记。

本单只收 `2026-11-19-generalize-sanitize` 合入 main 之后仍未入库的代码与文档补丁。不含那张旧单的状态改写，也不提交二审回执文件。

## 输入

- 背景：见 `2026-11-19-generalize-sanitize` 的审查栏与未测项。主体已合入 `8855c72`；本单基于当时相对该提交准备、但未入库的补丁，在最新 `origin/main` 上重做并重新核验，不要假设可以干净地直接打到当前 tip。

## 涉及文件

- `lib/database/encryption.ts`
- `__tests__/lib/encryption-production.test.ts`
- `scripts/fix-auth-mariadb-10.4.sh`
- `__tests__/scripts/mariadb-auth-example.test.ts`
- `manual/security.md`
- `docs/dependency-licenses.md`

## 约束

- 不做：不合并、不发版、不部署、不改仓库可见性、不加项目许可证、不改写历史、不提交二审回执、不在仓库中写入代码助手或二审工具名、不把 `2026-11-19-generalize-sanitize` 改回非标准状态、不处理依赖升级或漏洞修复
- 只在上面的分支工作；不合并；不改「涉及文件」以外的文件，确需改时写进「结果 → 偏离」
- 提交信息用中文，`feat:` / `fix:` / `docs:` 等前缀 + 正文，不加 Co-Authored-By
- 不读密钥、`.env`、认证材料
- 许可证清单只记录可核对事实：已安装包用其 `package.json` 的 `license` 字段；当前环境未装上的可选包可用 `package-lock.json` 里的 `license` 字段；两边都没有可用声明时才记为「未知」。不要编造许可证。数量必须按当前 lockfile 与安装结果重新统计，不要照抄旧补丁里的数字
- 风险点：生产加解密空串边界；手册中的密钥更换说明不得写成已实测的迁移步骤

## 分步任务

1. [x] 改 `lib/database/encryption.ts`：`encryptPassword` / `decryptPassword` 在生产环境遇到空串时，仍返回空串，但须先走密钥校验，缺失或公开示例密钥应当失败；非生产和合法密钥下空串仍是空串。自检：`npx jest --watchman=false --runInBand __tests__/lib/encryption-production.test.ts` 通过，并覆盖该空串行为。
2. [x] 改 `scripts/fix-auth-mariadb-10.4.sh`：不要用 GNU `stat -c` 检查 defaults 文件权限，改用仓库已依赖的 `node` 读取权限（八进制，仍只接受 `600` 或 `400`）；找不到 `node` 时失败退出，不继续授权。自检：`npx jest --watchman=false --runInBand __tests__/scripts/mariadb-auth-example.test.ts` 通过；必要时把测试的 `PATH` 补上 `node` 所在目录。
3. [x] 改 `manual/security.md`：写明仓库里没有经过实测的就地重加密命令；不要只改环境变量后继续读写旧密文，也不要删除仍要用旧密钥才能读出的记录；空字符串表示当时没有密码、不是迁移完成标记，生产环境即使遇到空串也先拒绝缺失或公开示例密钥；更换密钥须在维护窗口备份后，用仍配置着旧密钥的应用读出并确认，再换新密钥后通过应用重新保存，读不出来就停。不要把未验证步骤写成已验证。
4. [x] 按约束中的规则重写 `docs/dependency-licenses.md`，不要手工捏造条目。自检：未知项只出现在两边都没有可用声明时；文件仍声明这不是项目许可证、不表示可以发布。

## 验收标准

- [x] 生产环境对空串加解密会先拒绝缺失或公开示例密钥；合法密钥与非生产下空串仍往返为空串
- [x] MariaDB 示例脚本的权限检查在没有 GNU `stat -c` 时仍能工作，且缺 `node` 时失败关闭
- [x] 手册中的密钥更换与空串说明与代码行为一致，且未声称已用真实数据库验证
- [x] 依赖许可证清单按当前 lockfile 与安装结果重新生成，规则符合约束
- [x] `npx jest --watchman=false --runInBand __tests__/lib/encryption-production.test.ts __tests__/scripts/mariadb-auth-example.test.ts` 通过；`npx tsc --noEmit` 与相关 lint 通过
- [x] 「不做」的事确实没做

## 交付物

代码提交到上面的分支并推送；「结果」填好；状态改为 done 或 blocked。

## 给执行方的指令

box（`box-agent`）用 `oc-exec /home/box/repos/galileo .dev/tasks/2026-12-01-remaining-sanitize.md --push`：状态、结果和推送由包装器处理，执行器只按「分步任务」改代码并跑验收命令。`--push` 时提交信息带 `[skip-notify]`，只发唤醒 B（不发唤醒 A）。不加 `--push` 时只在 box 本地提交，靠唤醒 B 通知。

## 结果
- 执行方 / 开始–结束时间：box-agent / 2026-12-01T10:10:27+08:00–2026-12-01T10:14:37+08:00
- base..head：`2541534e2af3af47d7671d023f7f09b8823e0a7f..7a521298198c34e43bc42661dd45bdba1558b1f6`（代码改动在 `27cb73b`；`7a52129` 为填写结果。本轮审查与清理另见其后提交）
- 提交：
  | 提交号 | 说明 |
  |---|---|
  | d51fe74 | chore: 开始执行任务单 2026-12-01-remaining-sanitize [skip-notify] |
  | 27cb73b | fix: 补齐加密空串与 MariaDB 权限检查 |
  | 7a52129 | chore: 填写任务单 2026-12-01-remaining-sanitize 结果（done） [skip-notify] |
- 改动文件：`.dev/tasks/2026-12-01-remaining-sanitize.md`,`__tests__/lib/encryption-production.test.ts` `__tests__/scripts/mariadb-auth-example.test.ts`,`docs/dependency-licenses.md` `lib/database/encryption.ts`,`manual/security.md` `scripts/fix-auth-mariadb-10.4.sh`
- 测试：2026-12-01 10:16 Asia/Shanghai 在任务分支 `7a52129` 重跑。`npx jest --watchman=false --runInBand __tests__/lib/encryption-production.test.ts __tests__/scripts/mariadb-auth-example.test.ts` 为 18 passed；`npx tsc --noEmit`、`npm run lint`、以及这两个测试文件的 lint 均通过。原先写「包装器未代跑验收命令」不准确，执行日志里已有同样命令通过。
- 遇到的问题：无
- 偏离：无
- 新建文件（线索）：无
- 未完成：无
- 运行记录：`/home/box/oc-runs/2026-12-01-remaining-sanitize-20261201-101027.json`
- 日志：`/home/box/oc-runs/2026-12-01-remaining-sanitize-20261201-101027.log`
- 用时：实际运行 4.2 分钟（墙钟 250s / 实际运行 250s；超时按实际运行计）

## 审查

<!-- 负责 bot 填写：结论、关键 path:line、测试通过与否；长证据另放或只写路径。不要把回执文件提交进仓库，也不要在本栏写代码助手或二审工具名。 -->
- 验收：通过。对照 `2541534..7a52129`（其后只改本任务单）。改动文件未超出涉及清单，另改了本任务单并已在结果中列出。2026-12-01 10:16 Asia/Shanghai 在任务分支重跑：`npx jest --watchman=false --runInBand __tests__/lib/encryption-production.test.ts __tests__/scripts/mariadb-auth-example.test.ts` 为 18 passed；`npx tsc --noEmit`、`npm run lint`、以及这两个测试文件的 lint 均通过。`lib/database/encryption.ts` 生产环境空串先走 `assertProductionEncryptionKey`，合法密钥与非生产下空串仍返回空串，见 `__tests__/lib/encryption-production.test.ts`。`scripts/fix-auth-mariadb-10.4.sh` 改用 `node` 读权限，缺 `node` 时失败退出，测试覆盖该路径且标准输出未出现口令。`manual/security.md` 已写明空串含义、仓库没有经过实测的就地重加密命令、维护窗口备份/试读/重存，读不出来就停，且未写成已验证的迁移步骤。`docs/dependency-licenses.md` 按当前 lockfile 与安装结果逐条核对：1153 条一致，已安装 1058、未安装 95，未知 0（未安装项用 lockfile 的 license 回填），并声明这不是项目许可证、不表示可以发布。「不做」项在验收时成立：当时尚未合并（随后已由用户确认合入 main）、未发版、未改可见性或项目许可证、未改写历史、未提交回执、未改旧单、未处理依赖升级。提交信息为中文前缀，无 Co-Authored-By。已勾选分步任务与验收标准，并更正结果栏中不准确的测试说明。
- 二审：对照当时 `origin/main` `2541534` 与任务分支。代码、测试、手册和许可证清单都在范围内，空串与缺 `node` 的处理与任务单一致。原阻断：结果栏写入了代码助手模型名，违反「不在仓库中写入代码助手或二审工具名」；本提交已删除该行，并去掉执行方中的工具名。建议：脚本使用 `mode & 0o777`，setuid/setgid/sticky 不会进入比较（例如 `4600` 会被当成 `600`），比 GNU `stat -c '%a'` 略宽，本轮未改。线索：结果栏仍有 box 本机运行记录路径，若日后公开需另处理。二审未跑测试、未逐条核许可证，这两项已由验收补做。未在 BSD/macOS 或真实 MariaDB 上执行脚本。无剩余阻断。这不是发布或用户验收通过。
- 合并：已合并 `73ee90570f35647d4849634d00db837f542aab5f`（`merge: 合入通用化剩余补丁`）。用户已于 2026-12-01 最终验收，改为 verified。
