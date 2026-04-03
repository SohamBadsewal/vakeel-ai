import { NextResponse } from 'next/server'

export async function POST(request) {
  const body = await request.json()
  
  // Real implementation would pass this text to a Fine-Tuned DistilBERT model
  // via a Python FastAPI endpoint. For this Next.js stub, we mock the intelligence
  // by doing basic semantic checks on the prompt to give it a "learning" feel.
  
  const text = `${body.situation} ${body.parties} ${body.timeline}`.toLowerCase()
  
  let urgency = 'Medium'
  let clientTone = 'Calm, formal grievance'
  let opposition = 'Unresponsive, standard'
  let recommendedTone = 'Firm, legally objective'
  let noticeType = 'Standard Legal Notice (30-day compliance)'

  // Semantic heuristic stub (Mimics NLP classification outputs)
  if (text.includes('urgent') || text.includes('immediate') || text.includes('evict') || text.includes('threat')) {
    urgency = 'High'
    noticeType = 'Urgent Legal Notice with 7-day compliance deadline'
  }
  
  if (text.includes('angry') || text.includes('stress') || text.includes('harass') || text.includes('abuse')) {
    clientTone = 'Distressed, prolonged grievance'
    opposition = 'Aggressive/Hostile'
    recommendedTone = 'Strict, boundary-setting, non-aggressive'
  } else if (text.includes('ignore') || text.includes('not responding') || text.includes('ghost')) {
    opposition = 'Evasive, unresponsive'
    recommendedTone = 'Escalatory, demanding immediate compliance'
  }

  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500))

  return NextResponse.json({
    urgency,
    clientTone,
    opposition,
    recommendedTone,
    noticeType
  })
}
