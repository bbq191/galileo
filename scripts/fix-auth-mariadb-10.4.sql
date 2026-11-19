-- MariaDB 10.4 账号说明。直接执行本文件会失败，不会创建账号，也不会授权。
--
-- 10.4 中账号与全局权限存放在 mysql.global_priv，mysql.user 是其上的视图。
-- 不要 UPDATE 该视图。变更账号请使用 ALTER USER ... IDENTIFIED BY，或 CREATE USER。
-- IDENTIFIED BY 接收明文，由服务端哈希；省略口令会变成无密码账号。
-- 本仓库不调用 PASSWORD()，也不在文件中放置口令或全主机授权。
--
-- 可执行入口是 scripts/fix-auth-mariadb-10.4.sh。
-- 缺少操作者提供的 defaults 文件、非通配主机、业务库名和至少 12 位口令时，该脚本直接退出。

CALL galileo_refusing_unattended_account_change;
