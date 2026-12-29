import { start } from '../threads/engine';
import { bar } from './bar';
import { filter } from './filter';
import { gallery } from './gallery';
import { mail } from './mail';
import { still } from './still';
import { tools } from './tools';
import { viewer } from './viewer';

const threads = start(document.querySelector<HTMLCanvasElement>('#threads')!);
still(threads);
bar();
filter(threads);
tools(threads);
gallery(threads);
viewer();
mail();
