export async function POST(request) {
  const body = await request.json()
  
  // Real implementation uses Claude-Sonnet-3.5 with streaming.
  // Example actual Claude SDK call: 
  // const stream = await anthropic.messages.create({ stream: true, ... })
  
  // For the stub without API keys, we create a ReadableStream that feeds highly 
  // accurate legal boilerplate text chunk by chunk to simulate token streaming.

  const encoder = new TextEncoder()

  const draftText = `DRAFT LEGAL NOTICE
UNDER INSTRUCTIONS FROM CLIENT

To,
[Opposition Party Name]
[Address Line 1]
[Address Line 2]

Subject: Legal Notice regarding ${body.caseType || 'Dispute'}

Ref: Previous correspondence and timeline beginning roughly ${body.timeline || '[Date]'}

Sir/Madam,
Under the instructions from my client, I hereby issue you this legal notice under the applicable provisions of law:

1. That my client has instructed me to inform you regarding the ongoing issues stemming from the situation described as follows:
"${body.situation || '[Situation Details]'}"

2. That your conduct in this matter has been noted as highly concerning, leading to undue distress and financial implications for my client.

3. That despite various attempts to resolve this amicably, your response profile has been marked by evasion. Therefore, this formal notice stands as our final attempt to conclude this matter without judicial intervention.

4. We demand that you comply, rectify the grievance, and reply to this notice within the stipulated window.

Failure to comply will force my client to initiate civil and/or criminal proceedings against you in a competent court of law, holding you liable for all legal costs and consequences thereof.

Yours faithfully,


________________________
Advocate for the Client
[Date & Place]`

  const stream = new ReadableStream({
    async start(controller) {
      const words = draftText.split(/(\s+)/)
      
      for (let i = 0; i < words.length; i++) {
        // Encode chunk as Server-Sent Event
        const chunk = `data: ${JSON.stringify(words[i])}\n\n`
        controller.enqueue(encoder.encode(chunk))
        
        // Simulate real LLM token streaming speed (15-40ms per token)
        await new Promise(r => setTimeout(r, Math.random() * 25 + 15))
      }
      controller.close()
    }
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive'
    }
  })
}
