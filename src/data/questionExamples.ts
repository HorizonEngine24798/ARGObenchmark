import type { QuestionExample } from './types';

export const questionExamples: QuestionExample[] = [
  {
    title: 'Foul water in a second Tolkien tale',
    domainCluster: 'Middle-earth places, Red Book narration, carried objects, peoples/race pages',
    difficultyTags: ['ambiguous fluid term', 'late convergence', 'source triangulation'],
    requiredCapabilities: ['branching search', 'candidate pruning', 'character-lore verification'],
    humanEffortEstimate: '45-75 min',
    modelFailurePattern: 'Overcommits to Entwash, Gimli, or famous-object branches before checking every clue.',
  },
  {
    title: 'Shire grave-distance riddle',
    domainCluster: 'Tolkien chronology, royal titles, burial traditions, Battle of Bywater records',
    difficultyTags: ['title ambiguity', 'geography', 'casualty caveat'],
    requiredCapabilities: ['entity disambiguation', 'geographic reasoning', 'source caveat handling'],
    humanEffortEstimate: '60-90 min',
    modelFailurePattern: 'Treats a locally plausible king or memory claim as sufficient.',
  },
  {
    title: 'Shire chronicle object chain',
    domainCluster: 'Red Book context, family names, father-son pairs, final-object details',
    difficultyTags: ['cross-work clue chain', 'name variants', 'obscure source mix'],
    requiredCapabilities: ['multi-hop retrieval', 'chronology handling', 'work-order reasoning'],
    humanEffortEstimate: '50-85 min',
    modelFailurePattern: 'Finds the Shire route but loses the final object asked for at the end.',
  },
];
