import type { Text } from './types';

export interface Shelf {
  name: Text;
  tools: string[];
}

/** Every tool of the page, in the order it is read. Where each one serves comes from the projects. */
export const SHELVES: Shelf[] = [
  { name: { en: 'Languages', fr: 'Langages' }, tools: ['Python', 'Java', 'C#', 'TypeScript'] },
  { name: { en: 'Servers', fr: 'Serveurs' }, tools: ['FastAPI', 'Spring Boot', '.NET'] },
  { name: { en: 'Screens', fr: 'Interfaces' }, tools: ['React', 'Next.js', 'Angular', 'Three.js'] },
  { name: { en: 'Data', fr: 'Données' }, tools: ['PostgreSQL', 'PostGIS', 'pgvector', 'Redis', 'Kafka', 'DuckDB'] },
  { name: { en: 'AI', fr: 'IA' }, tools: ['PyTorch', 'XGBoost', 'ONNX Runtime', 'LangGraph', 'MCP'] },
  { name: { en: 'Delivery', fr: 'Mise en service' }, tools: ['Docker', 'Kubernetes', 'GitHub Actions', 'Prometheus, Grafana'] },
];
