import type { Kind } from '../types';
import { contact, hero } from './flow';
import { index } from './list';
import { route } from './route';
import { stadium } from './stadium';
import { calendar } from './calendar';
import { bars } from './bars';
import { match } from './match';
import { tools } from './tools';
import { path } from './path';
import { study } from './study';
import { lost } from './lost';

export const KINDS: Record<string, Kind> = { hero, contact, index, route, stadium, calendar, bars, match, tools, path, study, lost };
