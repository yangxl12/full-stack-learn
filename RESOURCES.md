# 做工单项目时，可以去哪儿查？

第一课只需要下面第一项。做到后面的功能，再回来找对应的资料。每次带走一个能在自己项目里验证的答案就够了。

## 提交工单

- **页面超时了，可以自动再发一次吗？** 先读 HTTP 标准第 9.2.2 节。想想“再发一次”会不会多建一张单。再看 504 的定义，找出是谁在等谁的答复。 [什么时候可以重试](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2) · [504 的含义](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.6.5)

## 领取、查找和关闭工单

- **领取成功了，历史却没记上，怎么办？** 先看 PostgreSQL 教程里的转账例子：扣款和入账必须一起成功。把这两步换成“改负责人”和“写领取历史”，试一次第二步失败时会怎样。等两个客服开始抢单，再读 Read Committed（读已提交）一节。 [事务教程](https://www.postgresql.org/docs/current/tutorial-transactions.html) · [事务隔离](https://www.postgresql.org/docs/current/transaction-iso.html)
- **数据库能帮我挡住哪些错误？** 读 Unique Constraints（唯一约束），想想怎么拦住同一笔报修重复建单。再读 Foreign Keys（外键），看看怎样才能让每张单都指向一家确实存在的公司。 [数据库约束](https://www.postgresql.org/docs/current/ddl-constraints.html)
- **给列表加了索引，真的查得更快了吗？** 拿项目里“最近的待办工单”这条查询，读 EXPLAIN Basics，看数据库打算怎样找这些行。再用 EXPLAIN ANALYZE 看实际执行的行数和时间。 [怎么看查询计划](https://www.postgresql.org/docs/current/using-explain.html)
- **客服登录了，他能关这张单吗？** 重点读 Deny by Default 和 Validate the Permissions on Every Request。拿另一家公司的工单试一遍，找出服务在哪里检查这位客服的权限。 [OWASP 权限检查指南](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)

## 导出、发布和查故障

- **有人导出报表，为什么别人查单也会慢？** 看 Node.js 怎样分配工作。回到导出代码，找出哪一步会一直占着处理请求的线程，导出时再测一次列表耗时。 [Node.js 事件循环与工作线程池](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop)
- **用户说“今天打开列表特别慢”，从哪里查起？** 先用指标看多少请求受影响，再沿一条请求查各段耗时，去最慢的那一段找日志。 [OpenTelemetry 日志、指标与追踪](https://opentelemetry.io/docs/concepts/signals/) · [Google SRE 常看的四类指标](https://sre.google/sre-book/monitoring-distributed-systems/#xref_monitoring_golden-signals)
- **同事换台电脑，怎么启动同一套服务？** 对照 Compose 文档里的 services、networks、volumes 三项，在自己的配置中找出要启动哪些程序、API 怎么连数据库、工单数据存在哪里。 [Docker Compose 的工作方式](https://docs.docker.com/compose/intro/compose-application-model/)
