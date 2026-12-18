# Firebase Firestore Reference Structure (Optional Future Adapter)

By default, AgroLingo runs 100% locally via `LocalStorageAdapter` (`agrolingo:v1:`). If a cloud backend is desired later via `FirebaseAdapter.stub.ts`, map collections as follows:

- `/profiles/{userId}` — `UserProfile` document (`role`, `displayName`, `groupId`, `settings`, `cefrPlacement`)
- `/groups/{groupId}` — `ClassGroup` document (`name`, `teacherId`, `studentIds`, `inviteCode`)
- `/progress/{userId}` — `ProgressState` document (`xp`, `coins`, `streakDays`, `completedLessonIds`, `vocabSrs`, `weaknessProfile`)
- `/progress/{userId}/attempts/{attemptId}` — `Attempt` records
- `/homeworks/{homeworkId}` — `Homework` assignments
- `/homeworks/{homeworkId}/submissions/{submissionId}` — `HomeworkSubmission` records
- `/learning/{userId}/notes/{lessonId}` — `LessonNote`
- `/learning/{userId}/innovation/{submissionId}` — `InnovationSubmission`

## Security Rule Principles

- Students can read/write only their own `/progress/{userId}` and submit to assigned `/homeworks/{homeworkId}/submissions`.
- Teachers can manage `/groups`, `/homeworks`, and grade submissions for students in their assigned `groupId`.
- Guardians can read only linked `studentIds` documents in read-only mode.
