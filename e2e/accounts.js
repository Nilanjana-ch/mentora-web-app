export const PASSWORD = 'Test1234pass';

export const accounts = {
  student: { name: 'E2E Student', email: 'e2e-student@test.local', role: 'Student' },
  teacher: { name: 'E2E Teacher', email: 'e2e-teacher@test.local', role: 'Teacher' },
  alumni: { name: 'E2E Alumni', email: 'e2e-alumni@test.local', role: 'Alumni' },
};

// login session save kora file
export const authFile = (role) => `e2e/.auth/${role}.json`;