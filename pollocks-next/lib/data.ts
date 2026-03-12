import fs from 'fs';
import path from 'path';

const DATA_PATH = path.join(process.cwd(), 'data', 'content.json');

export interface Download {
  title: string;
  desc: string;
  file: string;
  date: string;
}

export interface Conclave {
  heading: string;
  date: string;
  time: string;
  venue: string;
}

export interface ContentData {
  curriculum: {
    downloads: Download[];
  };
  dashboard: {
    conclave: Conclave;
  };
}

export function getContent(): ContentData {
  if (!fs.existsSync(DATA_PATH)) {
    return {
      curriculum: { downloads: [] },
      dashboard: { conclave: { heading: '', date: '', time: '', venue: '' } }
    };
  }
  const fileContent = fs.readFileSync(DATA_PATH, 'utf8');
  return JSON.parse(fileContent);
}

export function saveContent(data: ContentData) {
  const dir = path.dirname(DATA_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2), 'utf8');
}
