import { test } from 'node:test';
import assert from 'node:assert/strict';
import { missingFeedback, initials, readableStatus } from '../lib/hiring';
import { LoginSchema, RegisterSchema } from '../lib/validations/auth';

test('partially submitted panel feedback stays outstanding for the missing interviewer', () => {
  const panel = [{ id: 'one', name: 'Alex' }, { id: 'two', name: 'Maya' }];
  assert.deepEqual(missingFeedback(panel, [{ interviewerId: 'one' }]), [panel[1]]);
  assert.deepEqual(missingFeedback(panel, panel.map(item => ({ interviewerId: item.id }))), []);
  assert.deepEqual(missingFeedback([], []), []);
});

test('feedback from a non-panel member does not close an assigned follow-up', () => {
  assert.deepEqual(missingFeedback([{ id: 'assigned' }], [{ interviewerId: 'other' }]), [{ id: 'assigned' }]);
});

test('candidate initials and statuses remain readable', () => {
  assert.equal(initials('  Nadia   Perera '), 'NP');
  assert.equal(initials('Alex'), 'A');
  assert.equal(readableStatus('IN_PROCESS'), 'In process');
});

test('Zod upgrade preserves credential validation', () => {
  assert.equal(LoginSchema.safeParse({ email: 'not-an-email', password: 'x' }).success, false);
  assert.equal(LoginSchema.safeParse({ email: 'person@example.com', password: '' }).success, false);
  assert.equal(LoginSchema.safeParse({ email: 'person@example.com', password: 'valid-password' }).success, true);
  assert.equal(RegisterSchema.safeParse({ name: 'Person', email: 'person@example.com', password: 'short' }).success, false);
});
