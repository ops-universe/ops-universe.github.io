import {catalogById} from '@/data/projects';
// Non-product palette defaults. Product colors are registry-derived.
type Accent = {light:string;dark:string};
export const projectAccents: Record<string, Accent> & {universe: Accent} = {
  "universe": {
    "light": "#4338a0",
    "dark": "#b7b5ff"
  },
  "repoops": {
    "light": "#365c2c",
    "dark": "#d5ed91"
  },
  "jobsops": {
    "light": "#7138a8",
    "dark": "#d8b4fe"
  },
  "dailytoolsops": {
    "light": "#a04412",
    "dark": "#ffba78"
  },
  "integrationops": {
    "light": "#087087",
    "dark": "#77d9ef"
  },
  "ops-template": {
    "light": "#425b85",
    "dark": "#a8c5f4"
  },
  "ops-ui": {
    "light": "#98386e",
    "dark": "#ffa8d8"
  },
  "ops-cli": {
    "light": "#35695e",
    "dark": "#9de2cd"
  },
  "ops-standards": {
    "light": "#775538",
    "dark": "#e5c29b"
  }
};
export function projectAccent(name:string): Accent {
 const key=name.toLowerCase(),p=catalogById.get(key);
 if(p)return {light:p.palette.lightAccent,dark:p.palette.darkAccent};
 return (Object.hasOwn(projectAccents,key)?projectAccents[key]:undefined)??projectAccents.universe;
}
