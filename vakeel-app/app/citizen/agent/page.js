'use client'

import { useState } from 'react'
import PageHeader from '@/components/PageHeader'
import AgentChat from '@/components/AgentChat'
import DocumentPreview from '@/components/DocumentPreview'
import styles from '@/app/agent.module.css'

export default function CitizenAgentPage() {
  const [currentStage, setCurrentStage] = useState('CASE TYPE')
  const [isTyping, setIsTyping] = useState(false)
  const [documentContent, setDocumentContent] = useState('')
  const [messages, setMessages] = useState([
    { 
      role: 'agent', 
      content: 'Hello. I am the Nyaya Legal Agent. To help construct your legal document, what is the nature of your matter?',
      options: ['Rent Dispute', 'Property Dispute', 'Consumer Complaint', 'Employment Issue', 'Family Matter', 'Other']
    }
  ])

  // Context stored during the interview
  const [context, setContext] = useState({
    caseType: '',
    situation: '',
    parties: '',
    timeline: '',
    sentimentAnalysis: null
  })

  const simulateTyping = (callback, delay = 800) => {
    setIsTyping(true)
    setTimeout(() => {
      setIsTyping(false)
      callback()
    }, delay)
  }

  const handleSelectOption = (option) => {
    // Add user selection to chat
    setMessages(prev => [...prev, { role: 'user', content: option }])
    
    if (currentStage === 'CASE TYPE') {
      setContext(prev => ({ ...prev, caseType: option }))
      setCurrentStage('SITUATION')
      simulateTyping(() => {
        setMessages(prev => [...prev, {
          role: 'agent',
          content: `I understand this is a ${option}. Briefly describe the situation in your own words. What outcome are you seeking?`,
          requiresInput: true
        }])
      })
    } else if (currentStage === 'ANALYSIS' && option.includes('Yes')) {
      setCurrentStage('GENERATION')
      simulateTyping(() => {
        setMessages(prev => [...prev, {
          role: 'agent',
          content: 'Generating your legal notice based on our analysis...',
          requiresInput: false
        }])
        generateDocument()
      }, 1000)
    } else if (currentStage === 'ANALYSIS' && option.includes('correct')) {
      setCurrentStage('SITUATION')
      simulateTyping(() => {
        setMessages(prev => [...prev, {
          role: 'agent',
          content: 'Please provide the additional details or corrections.',
          requiresInput: true
        }])
      })
    }
  }

  const handleSendMessage = async (text) => {
    setMessages(prev => [...prev, { role: 'user', content: text }])

    if (currentStage === 'SITUATION') {
      setContext(prev => ({ ...prev, situation: text }))
      setCurrentStage('PARTIES')
      simulateTyping(() => {
        setMessages(prev => [...prev, {
          role: 'agent',
          content: 'Tell me about the other party. What is your relationship with them, and are there any previous communications?',
          requiresInput: true
        }])
      })
    } else if (currentStage === 'PARTIES') {
      setContext(prev => ({ ...prev, parties: text }))
      setCurrentStage('TIMELINE')
      simulateTyping(() => {
        setMessages(prev => [...prev, {
          role: 'agent',
          content: 'When did this problem begin? Has it been ongoing or was there a specific incident?',
          requiresInput: true
        }])
      })
    } else if (currentStage === 'TIMELINE') {
      setContext(prev => ({ ...prev, timeline: text }))
      setCurrentStage('ANALYSIS')
      
      // Call our API Stub for Sentiment Analysis
      setIsTyping(true)
      try {
        const res = await fetch('/api/agent/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...context, timeline: text })
        })
        const data = await res.json()
        setIsTyping(false)
        
        setContext(prev => ({ ...prev, sentimentAnalysis: data }))
        setMessages(prev => [...prev, {
          role: 'agent',
          content: 'I have analyzed the details. Does this reflect your situation accurately?',
          analysis: `CASE ANALYSIS SUMMARY\n--------------------------\nNature:           ${context.caseType || 'Dispute'}\nUrgency Level:    ${data.urgency}\nClient Tone:      ${data.clientTone}\nOpposition:       ${data.opposition}\nRecommended Tone: ${data.recommendedTone}\nNotice Type:      ${data.noticeType}`,
          options: ['Yes, proceed', 'Let me correct something']
        }])
      } catch (error) {
        setIsTyping(false)
        setMessages(prev => [...prev, { role: 'agent', content: 'An error occurred during analysis.', requiresInput: true }])
      }
    }
  }

  const generateDocument = async () => {
    try {
      const res = await fetch('/api/agent/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(context)
      })
      
      if (!res.body) return
      
      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let streamContent = ''

      while (true) {
        const { value, done } = await reader.read()
        if (done) break
        
        const chunk = decoder.decode(value, { stream: true })
        // The API sends SSE format: data: "text"\n\n
        const lines = chunk.split('\n')
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const text = JSON.parse(line.slice(6))
              streamContent += text
              setDocumentContent(streamContent)
            } catch (e) {
              // Ignore parse errors on incomplete chunks
            }
          }
        }
      }
      
      setMessages(prev => [...prev, {
        role: 'agent',
        content: 'Your draft is ready. You can review it, copy it, or download it as a PDF.'
      }])
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <>
      <PageHeader title="Legal Agent Workspace" />
      <div className={styles.container}>
        <AgentChat 
          messages={messages} 
          onSendMessage={handleSendMessage} 
          onSelectOption={handleSelectOption}
          isTyping={isTyping}
          currentStage={currentStage}
        />
        <DocumentPreview documentContent={documentContent} />
      </div>
    </>
  )
}
