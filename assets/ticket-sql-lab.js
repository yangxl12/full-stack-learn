const lab = document.getElementById("sql-lab");
const sql = document.getElementById("sql");
const result = document.getElementById("sql-result");
const run = document.getElementById("run-sql");
const reset = document.getElementById("reset-sql");
const schema = document.getElementById("ticket-schema").textContent;

let database;

async function openDatabase() {
  const { PGlite } = await import("https://cdn.jsdelivr.net/npm/@electric-sql/pglite@0.6.1/dist/index.js");
  const db = new PGlite();
  try {
    await db.exec(schema);
    return db;
  } catch (error) {
    await db.close().catch(() => {});
    throw error;
  }
}

function formatResult({ fields, rows, affectedRows }) {
  if (fields.length) {
    if (!rows.length) return "查到 0 行。";

    const names = fields.map(({ name }) => name);
    const lines = rows.map((row) => names.map((name) => row[name] ?? "NULL").join("  |  "));
    return [`返回 ${rows.length} 行。`, names.join("  |  "), ...lines].join("\n");
  }

  return `语句执行成功，影响 ${affectedRows ?? 0} 行。`;
}

async function runTask(task) {
  run.disabled = true;
  reset.disabled = true;
  result.textContent = database ? "正在运行……" : "正在启动 PostgreSQL……";
  try {
    result.textContent = await task();
  } catch (error) {
    result.textContent = database
      ? `SQL 执行失败。\n${error.message}`
      : `练习库启动失败。请检查网络后重试。\n${error.message}`;
  } finally {
    run.disabled = false;
    reset.disabled = false;
  }
}

lab.addEventListener("submit", (event) => {
  event.preventDefault();
  const statement = sql.value.trim();
  if (!statement) {
    result.textContent = "请先输入一条 SQL。";
    return;
  }

  void runTask(async () => {
    database ??= await openDatabase();
    const results = await database.exec(statement);
    return results.map(formatResult).join("\n\n");
  });
});

reset.addEventListener("click", () => {
  void runTask(async () => {
    if (database) {
      const previousDatabase = database;
      database = undefined;
      await previousDatabase.close();
    }

    database = await openDatabase();
    sql.value = sql.defaultValue;
    return "练习库已重开。工单表为空。";
  });
});
