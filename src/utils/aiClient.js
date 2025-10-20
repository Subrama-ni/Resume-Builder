// aiClient.js
// Client-side stub that calls the server-side Firebase callable function 'generateSummary'.
// Note: requires firebase/functions to be initialized in your project and deployed server function.

import { getFunctions, httpsCallable } from 'firebase/functions';

export async function generateAISummary(payload) {
  // payload shape: { name, headline, skills:[], projects:[], achievements:[], education, yearsExperience }
  const functions = getFunctions();
  const generateSummary = httpsCallable(functions, 'generateSummary');

  // call the Cloud Function (requires user to be authenticated if function checks auth)
  const res = await generateSummary(payload);
  // res.data expected to be { summary: '...' }
  if (!res || !res.data) throw new Error('Invalid response from summary function');
  return res.data.summary;
}
