# 后端实战资料

每次只读当前问题对应的小节，带着一个能在项目里检查的问题回来。

- HTTP 超时后能否重试？先读 §9.2.2，再对照 §15.6.5 看 504 表示谁在等待。 [RFC 9110 · Idempotent Methods](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2) · [504 Gateway Timeout](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.6.5)
- 两条写入怎样一起成功或撤销？先看教程的转账例子。出现并发争抢时，再读 Read Committed。 [PostgreSQL · Transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html) · [Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html)
- 哪些规则让数据库兜底？重点看 Unique Constraints 和 Foreign Keys，画出工单与租户的关联。 [PostgreSQL · Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)
- 怎样判断索引是否对真实查询有帮助？用自己的列表查询对照计划阅读 EXPLAIN Basics 和 EXPLAIN ANALYZE。 [PostgreSQL · Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
- 服务如何检查“这个人能不能改这张工单”？重点读 Deny by Default 和 Validate the Permissions on Every Request。 [OWASP · Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)
- 为什么导出文件会拖慢无关的接口？用事件循环、工作线程池的分工解释一次观测。 [Node.js · Don't Block the Event Loop](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop)
- 一次慢请求从哪里查？先画出请求经过的各段，再选择日志、指标或追踪。 [OpenTelemetry · Signals](https://opentelemetry.io/docs/concepts/signals/) · [Google SRE · The Four Golden Signals](https://sre.google/sre-book/monitoring-distributed-systems/#xref_monitoring_golden-signals)
- 怎样让同事在空环境启动同一套服务？对照 services、networks、volumes 解释 API 如何连数据库以及数据存在哪里。 [Docker · How Compose works](https://docs.docker.com/compose/intro/compose-application-model/)
