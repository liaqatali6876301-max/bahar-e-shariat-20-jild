export type TopicCategoryTab =
  | 'overview'
  | 'ayat'
  | 'ahadith'
  | 'aqaid'
  | 'masail'
  | 'waqiat'
  | 'sawalnama'
  | 'fulltext';

export type SubFolderKey =
  | 'fulltext'
  | 'sawalnama'
  | 'ayat'
  | 'ahadith'
  | 'aqaid'
  | 'masail'
  | 'waqiat'
  | 'abwab';

export interface SawalnamaEntry {
  id: string;
  volumeNumber: number;
  urduNumber: string;
  volumeTitle: string;
  topic: string;
  question: string;
  answer: string;
  page: number;
  reference: string;
}

export interface QuranAyah {
  id: string;
  surahRef: string;
  arabic: string;
  translation: string;
  context: string;
  sourcePage: string;
  page?: number;
}

export interface HadithEntry {
  id: string;
  title: string;
  arabic?: string;
  text: string;
  narratorAndSource: string;
  sourcePage: string;
  page?: number;
}

export interface AqeedahEntry {
  id: string;
  title: string;
  text: string;
  reference: string;
  sourcePage: string;
  page?: number;
}

export interface MasalahEntry {
  id: string;
  title: string;
  text: string;
  reference: string;
  sourcePage: string;
  page?: number;
}

export interface WaqiahEntry {
  id: string;
  title: string;
  narrative: string;
  lesson: string;
  reference: string;
  sourcePage: string;
  page?: number;
}

export interface FullPageEntry {
  page: number;
  paragraphs: string[];
}

export interface FullVolumeArchive {
  volumeNumber: number;
  urduNumber: string;
  folderName: string;
  pdfStartPage: number;
  pdfEndPage: number;
  stats: {
    pages: number;
    words: number;
    ayat: number;
    ahadith: number;
    aqaid: number;
    masail: number;
    waqiat: number;
  };
  pages: FullPageEntry[];
  parsed: {
    ayat: QuranAyah[];
    ahadith: HadithEntry[];
    aqaid: AqeedahEntry[];
    masail: MasalahEntry[];
    waqiat: WaqiahEntry[];
  };
}

export interface VolumeData {
  volumeNumber: number;
  urduNumber: string;
  folderName: string;
  title: string;
  subtitle: string;
  pdfStartPage: number;
  pdfEndPage: number;
  summary: string;
  chapters: string[];
  ayat: QuranAyah[];
  ahadith: HadithEntry[];
  aqaid: AqeedahEntry[];
  masail: MasalahEntry[];
  waqiat: WaqiahEntry[];
}
