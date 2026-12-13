import { VolumeData } from '../types';
import { jild01 } from './jild-01';
import { jild02 } from './jild-02';
import { jild03 } from './jild-03';
import { jild04 } from './jild-04';
import { jild05 } from './jild-05';
import { jild06 } from './jild-06';
import { jild07 } from './jild-07';
import { jild08 } from './jild-08';
import { jild09 } from './jild-09';
import { jild10 } from './jild-10';
import { jild11 } from './jild-11';
import { jild12 } from './jild-12';
import { jild13 } from './jild-13';
import { jild14 } from './jild-14';
import { jild15 } from './jild-15';
import { jild16 } from './jild-16';
import { jild17 } from './jild-17';
import { jild18 } from './jild-18';
import { jild19 } from './jild-19';
import { jild20 } from './jild-20';

export const ALL_VOLUMES: VolumeData[] = [
  jild01,
  jild02,
  jild03,
  jild04,
  jild05,
  jild06,
  jild07,
  jild08,
  jild09,
  jild10,
  jild11,
  jild12,
  jild13,
  jild14,
  jild15,
  jild16,
  jild17,
  jild18,
  jild19,
  jild20,
];

export const SUBFOLDER_LABELS = {
  fulltext: 'مکمل متنِ جلد (حرف بحرف)',
  sawalnama: 'سوالنامہ (سوال و جواب)',
  ayat: 'آیاتِ قرآنی',
  ahadith: 'احادیثِ نبوی ﷺ',
  aqaid: 'عقائد و اصول',
  masail: 'شرعی مسائل',
  waqiat: 'مستند واقعات',
  abwab: 'فہرستِ ابواب',
} as const;
