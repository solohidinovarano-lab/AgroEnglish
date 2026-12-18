import { AttemptRepo } from './AttemptRepo';
import { HomeworkRepo } from './HomeworkRepo';
import { LessonRepo } from './LessonRepo';
import { ProgressRepo } from './ProgressRepo';
import { UserRepo } from './UserRepo';
import { VocabRepo } from './VocabRepo';

export const userRepo = new UserRepo();
export const progressRepo = new ProgressRepo();
export const lessonRepo = new LessonRepo();
export const homeworkRepo = new HomeworkRepo();
export const vocabRepo = new VocabRepo();
export const attemptRepo = new AttemptRepo();

export { AttemptRepo, HomeworkRepo, LessonRepo, ProgressRepo, UserRepo, VocabRepo };
