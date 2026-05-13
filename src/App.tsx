import { useState } from 'react'
import Anthropic from '@anthropic-ai/sdk'
import TextInput from './components/TextInput'
import TransformControls from './components/TransformControls'
import ResultDisplay from './components/ResultDisplay'

const client = new Anthropic({
  apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY,
  dangerouslyAllowBrowser: true,
})

function App() {
  const [text, setText] = useState('')
  const [tone, setTone] = useState('formal')
  const [result, setResult] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleTransform = async () => {
    try {
      setIsLoading(true)
      setError(null)
      const message = await client.messages.create({
        model: 'claude-sonnet-4-6',
        max_tokens: 1024,
        messages: [
          {
            role: 'user',
            content: `Rewrite the following text in a ${tone} tone. Return only the rewritten text, no explanations.\n\n${text}`,
          },
        ],
      })
      const content = message.content[0]
      if (content.type === 'text') {
        setResult(content.text)
      }
    } catch(err) {
      setError(`Something went wrong while loading: ${err}`)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-xl shadow-md p-8 w-full max-w-2xl">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">AI Text Transformer</h1>
        <TextInput
          value={text}
          onChange={setText}
        />

        <TransformControls
          value={tone}
          onChange={setTone}
          onClick={handleTransform}
          disabled={isLoading || !text}
          isLoading={isLoading}
        />

        <ResultDisplay
          error={error}
          result={result}
        />
      </div>
    </div>
  )
}

export default App