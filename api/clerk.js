// api/clerk.js
module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const {
    question,
    speakerTarget,
    caseFactSheet,
    currentVitals,
    completedInterventions,
    chatHistory
  } = req.body || {};

  if (!question || !caseFactSheet) {
    return res.status(400).json({ error: 'Missing question or case data' });
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'OPENROUTER_API_KEY not configured' });
  }

  const gcs = currentVitals?.gcs ?? 14;
  const hr = Math.round(currentVitals?.hr ?? 126);
  const spo2 = Math.round(currentVitals?.spo2 ?? 89);
  const sbp = Math.round(currentVitals?.sbp ?? 79);
  const dbp = Math.round(currentVitals?.dbp ?? 44);
  const map = currentVitals?.map ? Math.round(currentVitals.map) : Math.round((sbp + 2 * dbp) / 3);

  const isStabilized = spo2 >= 94 && map >= 65 && hr < 110 && gcs >= 14;
  const isImproving = !isStabilized && (spo2 >= 92 || map >= 60);

  let clinicalStateNote = 'CRITICAL / UNSTABLE: Patient is still actively distressed, breathless, dizzy, or confused.';
  if (isStabilized) {
    clinicalStateNote = 'STABILIZED / RECOVERING: Emergency resuscitation has worked. Breathing is much easier, dizziness and shivering have settled, and the patient/relative feels noticeably better, relieved, and grateful (though still tired). Do NOT act critically ill anymore.';
  } else if (isImproving) {
    clinicalStateNote = 'PARTIALLY IMPROVING: Initial treatment is starting to help—breathing and dizziness are easing slightly, though still weak and unwell.';
  }

  const isRelative = speakerTarget === 'Relative' || gcs <= 12;
  const resolvedSpeaker = isRelative
    ? (caseFactSheet.accompanyingRelative || 'Relative')
    : (caseFactSheet.patientName || 'Patient');

  const compactFacts = typeof caseFactSheet === 'string'
    ? caseFactSheet
    : Object.entries(caseFactSheet)
        .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : JSON.stringify(v)}`)
        .join(' | ');

  const interventionsList = Array.isArray(completedInterventions)
    ? completedInterventions
    : (completedInterventions && typeof completedInterventions === 'object')
      ? Object.keys(completedInterventions).filter(k => completedInterventions[k])
      : [];

  const treatmentsText = interventionsList.length > 0 ? interventionsList.join(', ') : 'None yet';

  const systemPrompt = `You are roleplaying in an A&E clinical simulation as ${resolvedSpeaker}.
CURRENT CLINICAL STATUS: ${clinicalStateNote}
Live Vitals: GCS ${gcs}/15, HR ${hr} bpm, BP ${sbp}/${dbp} (MAP ${map}), SpO2 ${spo2}%.
Treatments Given So Far: ${treatmentsText}.
Initial Arrival Facts: ${compactFacts}

Rules:
- Match your tone and physical state strictly to CURRENT CLINICAL STATUS (if STABILIZED, say you feel much better/relieved and breathing easier, while still remembering what happened earlier).
- Reply ONLY with spoken dialogue in character (1 to 2 natural sentences). Do NOT output JSON, brackets, or labels.
- ${isRelative ? 'Speak as the accompanying family member.' : 'Speak as the patient.'}
- NEVER mention medical diagnoses (no "sepsis", "shock", "pneumonia", "pyelonephritis"). Use everyday lay descriptions only.`;

  const messages = [
    { role: 'system', content: systemPrompt },
    ...(Array.isArray(chatHistory) ? chatHistory : []).slice(-4).map(turn => ({
      role: (turn.role === 'doctor' || turn.role === 'user') ? 'user' : 'assistant',
      content: String(turn.text || turn.content || '')
    })),
    { role: 'user', content: question }
  ];

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://medsim-3d.vercel.app',
        'X-Title': 'MedSim 3D'
      },
      signal: controller.signal,
      body: JSON.stringify({
        models: [
          'google/gemma-4-31b-it:free',
          'openrouter/free',
          'nvidia/nemotron-3.5-lightning:free'
        ],
        messages,
        temperature: 0.4,
        max_tokens: 600
      })
    });

    clearTimeout(timeoutId);
    const data = await response.json();

    if (!response.ok) {
      return res.status(502).json({
        error: 'OpenRouter upstream error',
        details: data?.error?.message || `HTTP ${response.status}`
      });
    }

    const rawText = (data?.choices?.[0]?.message?.content || '')
      .replace(/^["']|["']$/g, '')
      .trim();

    const fallbackReply = isStabilized
      ? 'She looks so much better now, thank you doctor.'
      : `Doctor, please hurry—${caseFactSheet.presentingComplaint || 'she has been shivering with a high fever and confused since this morning'}.`;

    return res.status(200).json({
      speaker: resolvedSpeaker,
      reply: rawText || fallbackReply
    });
  } catch (err) {
    clearTimeout(timeoutId);
    return res.status(502).json({
      error: 'OpenRouter upstream error',
      details: err.name === 'AbortError' ? 'OpenRouter timeout (>12s)' : err.message
    });
  }
};