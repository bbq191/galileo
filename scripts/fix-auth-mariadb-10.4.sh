#!/usr/bin/env bash
# MariaDB 10.4 账号示例。没有操作者提供的配置时直接失败，不写入默认口令，也不授权给全部主机。
#
# 10.4 事实（对照 MariaDB 文档，而不是把旧的可执行口令留在仓库里）：
# - 账号与全局权限在 mysql.global_priv；mysql.user 是其上的视图，不要 UPDATE 该视图。
# - ALTER USER ... IDENTIFIED BY '明文' 可用。服务端会哈希明文。本脚本不调用 PASSWORD()，也不预置哈希。
# - IDENTIFIED BY 只适用于 mysql_native_password / mysql_old_password。省略口令会得到无密码账号，本脚本不允许。
# - 管理连接使用 mode 600/400 的 defaults-extra-file，口令不出现在本文件和命令行参数里。
#
# 必需环境变量：
#   GALILEO_MYSQL_DEFAULTS_FILE  mysql --defaults-extra-file 用的文件
#   GALILEO_DB_ACCOUNT           要创建或修改的账号名
#   GALILEO_DB_HOST              账号主机。禁止 %、* 和 _（MariaDB 主机通配）
#   GALILEO_DB_SCHEMA            仅授予该库的 SELECT
#   GALILEO_DB_PASSWORD          至少 12 个字符。只允许字母数字和 @#%^*+=:.,?-
#
# 字符串字面量不做“再加一种转义”：
# MariaDB 默认把反斜杠当转义；NO_BACKSLASH_ESCAPES 下反斜杠是普通字符。
# 同一种替换不能在两种 sql_mode 里都表示同一个口令，因此含反斜杠、单引号、
# 双引号、空字节、换行或 shell 元字符的口令直接拒绝。
# 账号、库名、主机也只接受不会改变引号或标识符边界的字符。
# 本脚本没有连到 MariaDB 10.4 实库；服务端是否接受最终语句仍未核实。

set -euo pipefail

fail() {
  printf '%s\n' "$1" >&2
  exit 1
}

: "${GALILEO_MYSQL_DEFAULTS_FILE:=}"
: "${GALILEO_DB_ACCOUNT:=}"
: "${GALILEO_DB_HOST:=}"
: "${GALILEO_DB_SCHEMA:=}"
: "${GALILEO_DB_PASSWORD:=}"

[[ -n "$GALILEO_MYSQL_DEFAULTS_FILE" ]] || fail "缺少 GALILEO_MYSQL_DEFAULTS_FILE"
[[ -n "$GALILEO_DB_ACCOUNT" ]] || fail "缺少 GALILEO_DB_ACCOUNT"
[[ -n "$GALILEO_DB_HOST" ]] || fail "缺少 GALILEO_DB_HOST"
[[ -n "$GALILEO_DB_SCHEMA" ]] || fail "缺少 GALILEO_DB_SCHEMA"
[[ -n "$GALILEO_DB_PASSWORD" ]] || fail "缺少 GALILEO_DB_PASSWORD"

[[ "$GALILEO_MYSQL_DEFAULTS_FILE" != -* ]] || fail "defaults 文件路径不能以横线开头"
[[ "$GALILEO_DB_HOST" =~ ^[A-Za-z0-9.-]+$ ]] || fail "账号主机含有不允许的字符"
[[ "$GALILEO_DB_ACCOUNT" =~ ^[A-Za-z_][A-Za-z0-9_]*$ ]] || fail "账号名不合法"
[[ "$GALILEO_DB_SCHEMA" =~ ^[A-Za-z_][A-Za-z0-9_]*$ ]] || fail "库名不合法"

case "$GALILEO_DB_SCHEMA" in
  mysql|information_schema|performance_schema|sys)
    fail "不能把示例授权指到系统库"
    ;;
esac

[[ ${#GALILEO_DB_PASSWORD} -ge 12 ]] || fail "口令至少 12 个字符"
# bash 环境变量传不进空字节，因此这里只拒绝换行。空字节不是这条路径上的可达输入。
[[ "$GALILEO_DB_PASSWORD" != *$'\n'* ]] || fail "口令含有控制字符"
password_pattern='^[A-Za-z0-9@#%^*+=:.,?-]+$'
[[ "$GALILEO_DB_PASSWORD" =~ $password_pattern ]] || fail "口令含有当前脚本拒绝的字符"
case "$GALILEO_DB_PASSWORD" in
  password|changeme|galileo|admin|root|123456789012)
    fail "拒绝常见弱口令"
    ;;
esac

[[ -f "$GALILEO_MYSQL_DEFAULTS_FILE" ]] || fail "defaults 文件不存在"

# 不用 GNU stat -c（BSD/macOS 上不可用），改用仓库已依赖的 node 读取权限位。
command -v node >/dev/null 2>&1 || fail "未找到 node，未做任何授权"
mode=$(node -e 'const fs = require("fs"); process.stdout.write((fs.statSync(process.argv[1]).mode & 0o777).toString(8))' "$GALILEO_MYSQL_DEFAULTS_FILE") \
  || fail "无法读取 defaults 文件权限，未做任何授权"
[[ "$mode" == "600" || "$mode" == "400" ]] || fail "defaults 文件权限必须是 600 或 400"

command -v mysql >/dev/null 2>&1 || fail "未找到 mysql 客户端，未做任何授权"

# 值已经过允许集校验，这里只加引号，不再做会随 sql_mode 改变含义的转义。
printf -v quoted_account "'%s'" "$GALILEO_DB_ACCOUNT"
printf -v quoted_host "'%s'" "$GALILEO_DB_HOST"
printf -v quoted_password "'%s'" "$GALILEO_DB_PASSWORD"
printf -v sql 'CREATE USER IF NOT EXISTS %s@%s IDENTIFIED BY %s;\nALTER USER %s@%s IDENTIFIED BY %s;\nGRANT SELECT ON `%s`.* TO %s@%s;\nFLUSH PRIVILEGES;\n' \
  "$quoted_account" "$quoted_host" "$quoted_password" \
  "$quoted_account" "$quoted_host" "$quoted_password" \
  "$GALILEO_DB_SCHEMA" "$quoted_account" "$quoted_host"

printf '%s' "$sql" | mysql --defaults-extra-file="$GALILEO_MYSQL_DEFAULTS_FILE" --batch
printf '%s\n' "已提交账号变更（未打印口令）"
