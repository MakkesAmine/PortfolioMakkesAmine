import type { Project } from './types';
import { SHELVES, type Shelf } from './tools';

const files = import.meta.glob<{ default: Project }>('./projects/*.ts', { eager: true });

export const PROJECTS: Project[] = Object.values(files).map((m) => m.default).sort((a, b) => a.order - b.order);

/** The tools that serve in at least one project, with those projects. */
export const serves = (tool: string): Project[] => PROJECTS.filter((p) => p.tools.includes(tool));
export const TOOLS: Shelf[] = SHELVES.map((s) => ({ ...s, tools: s.tools.filter((t) => serves(t).length > 0) })).filter((s) => s.tools.length > 0);
