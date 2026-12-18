import { describe, expect, it } from 'vitest';
import {
  aOrAn,
  ingForm,
  pastParticiple,
  pastTense,
  pluralize,
  thirdPerson,
  withArticle,
} from '@/src/services/generator/morphology';

describe('English morphology engine for agricultural mechanization', () => {
  it('picks a vs an accurately including acronyms and silent h', () => {
    expect(aOrAn('tractor')).toBe('a');
    expect(aOrAn('hydraulic pump')).toBe('a');
    expect(aOrAn('hour meter')).toBe('an');
    expect(aOrAn('air filter')).toBe('an');
    expect(aOrAn('oil filter')).toBe('an');
    expect(aOrAn('PTO shaft')).toBe('a');
    expect(aOrAn('RTK antenna')).toBe('an');
    expect(aOrAn('ISOBUS terminal')).toBe('an');
    expect(withArticle('engine', true)).toBe('An engine');
  });

  it('pluralizes regular, consonant-y, and irregular nouns cleanly', () => {
    expect(pluralize('tractor')).toBe('tractors');
    expect(pluralize('knife')).toBe('knives');
    expect(pluralize('chassis')).toBe('chassis');
    expect(pluralize('chassis')).toBe('chassis');
    expect(pluralize('pulley')).toBe('pulleys');
    expect(pluralize('assembly')).toBe('assemblies');
    expect(pluralize('switch')).toBe('switches');
    expect(pluralize('soil')).toBe('soil');
  });

  it('conjugates third person, past tense, past participle, and -ing forms', () => {
    expect(thirdPerson('check')).toBe('checks');
    expect(thirdPerson('flush')).toBe('flushes');
    expect(thirdPerson('apply')).toBe('applies');
    expect(thirdPerson('have')).toBe('has');

    expect(pastTense('clog')).toBe('clogged');
    expect(pastTense('inspect')).toBe('inspected');
    expect(pastTense('break')).toBe('broke');
    expect(pastParticiple('break')).toBe('broken');
    expect(pastParticiple('wear')).toBe('worn');

    expect(ingForm('run')).toBe('running');
    expect(ingForm('clog')).toBe('clogging');
    expect(ingForm('replace')).toBe('replacing');
  });
});
