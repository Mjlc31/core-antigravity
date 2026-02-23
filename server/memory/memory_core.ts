import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.resolve(process.cwd(), 'core_memory.db');
const db = new Database(dbPath);

// Initialize tables
db.exec(`
  CREATE TABLE IF NOT EXISTS client_context (
    id TEXT PRIMARY KEY,
    nome_empresa TEXT,
    historico_interacoes TEXT
  );

  CREATE TABLE IF NOT EXISTS active_tasks (
    id TEXT PRIMARY KEY,
    responsavel TEXT,
    status TEXT,
    agente_criador TEXT
  );
`);

export function save_interaction(client_id: string, text: string, nome_empresa: string = "Desconhecida") {
  const stmt = db.prepare('SELECT historico_interacoes FROM client_context WHERE id = ?');
  const row = stmt.get(client_id) as { historico_interacoes: string } | undefined;

  let newHistory = text;
  if (row) {
    newHistory = row.historico_interacoes + '\n---\n' + text;
    const updateStmt = db.prepare('UPDATE client_context SET historico_interacoes = ? WHERE id = ?');
    updateStmt.run(newHistory, client_id);
  } else {
    const insertStmt = db.prepare('INSERT INTO client_context (id, nome_empresa, historico_interacoes) VALUES (?, ?, ?)');
    insertStmt.run(client_id, nome_empresa, newHistory);
  }
}

export function get_client_context(client_id: string): string {
  const stmt = db.prepare('SELECT historico_interacoes FROM client_context WHERE id = ?');
  const row = stmt.get(client_id) as { historico_interacoes: string } | undefined;
  return row ? row.historico_interacoes : "Nenhum histórico encontrado.";
}
