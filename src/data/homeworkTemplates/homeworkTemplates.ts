import type { Homework } from '@/src/types';

export interface HomeworkTemplate {
  id: string;
  title: Homework['title'];
  instructions: Homework['instructions'];
  type: Homework['type'];
  maxPoints: number;
  rubricId?: string;
}

export const HOMEWORK_TEMPLATES: HomeworkTemplate[] = [
  {
    id: 'tpl-machine-desc',
    title: {
      uz: 'Mashina tavsifi (50 soʻz)',
      en: 'Describe a Farm Machine (50 words)',
      ru: 'Описание сельхозмашины (50 слов)',
    },
    instructions: {
      uz: 'Bitta qishloq xoʻjaligi mashinasini tanlang (tractor, combine harvester yoki seeder) va uning vazifasi, asosiy qismlari hamda oʻlchamlari haqida 40–60 soʻz yozing.',
      en: 'Choose one farm machine (tractor, combine harvester, or seeder) and write 40–60 words about what it is used for and its main components.',
      ru: 'Выберите одну машину (tractor, combine harvester или seeder) и напишите 40–60 слов о её назначении и основных узлах.',
    },
    type: 'writing',
    maxPoints: 100,
    rubricId: 'rubric-writing-tech',
  },
  {
    id: 'tpl-supplier-email',
    title: {
      uz: 'Ehtiyot qism buyurtma xati (70 soʻz)',
      en: 'Write an Email to a Spare Parts Supplier',
      ru: 'Деловое письмо поставщику запчастей',
    },
    instructions: {
      uz: 'Yetkazib beruvchiga moy filtri va gidravlik shlang narxi hamda yetkazib berish muddati haqida rasmiy xat yozing (60–80 soʻz).',
      en: 'Write a polite 60–80 word email requesting price and delivery time for two oil filters and a high-pressure hydraulic hose.',
      ru: 'Напишите вежливое письмо (60–80 слов) с запросом цены и срока поставки двух масляных фильтров и рукава высокого давления.',
    },
    type: 'writing',
    maxPoints: 100,
    rubricId: 'rubric-writing-tech',
  },
  {
    id: 'tpl-safety-briefing',
    title: {
      uz: 'Ustaxona xavfsizligi boʻyicha ogʻzaki yoʻriqnoma',
      en: 'Safety Briefing Speaking Task',
      ru: 'Устный инструктаж по технике безопасности',
    },
    instructions: {
      uz: 'must va mustnʼt yordamida ustaxonadagi 4 ta xavfsizlik qoidasini ayting yoki yozib oling.',
      en: 'Deliver a short 4-rule workshop safety briefing using "must" and "mustnʼt".',
      ru: 'Подготовьте краткий инструктаж из 4 правил мастерской с использованием "must" и "mustnʼt".',
    },
    type: 'speaking',
    maxPoints: 100,
    rubricId: 'rubric-innovation-core',
  },
];
