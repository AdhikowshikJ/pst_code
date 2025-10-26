import { useState, useEffect } from 'react'
import { supabase, isSupabaseConfigured } from './lib/supabase'
import './App.css'

function App() {
  const [code, setCode] = useState('')
  const [codeSnippets, setCodeSnippets] = useState([])
  const [loading, setLoading] = useState(false)

  // Fetch code snippets from Supabase
  const fetchCodeSnippets = async () => {
    if (!isSupabaseConfigured) return
    
    try {
      const { data, error } = await supabase
        .from('code_snippets')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (error) throw error
      setCodeSnippets(data || [])
    } catch (error) {
      console.error('Error fetching code snippets:', error)
    }
  }

  // Save code snippet to Supabase
  const saveCodeSnippet = async () => {
    if (!code.trim()) return
    
    if (!isSupabaseConfigured) {
      alert('Please configure your Supabase credentials in .env.local file')
      return
    }
    
    setLoading(true)
    try {
      const { error } = await supabase
        .from('code_snippets')
        .insert([{ content: code }])
      
      if (error) throw error
      
      setCode('')
      fetchCodeSnippets() // Refresh the list
    } catch (error) {
      console.error('Error saving code snippet:', error)
      alert('Error saving code snippet. Please check your Supabase configuration.')
    } finally {
      setLoading(false)
    }
  }

  // Delete code snippet from Supabase
  const deleteCodeSnippet = async (id) => {
    if (!isSupabaseConfigured) {
      return
    }
    
    // Optimistically remove from UI first
    setCodeSnippets(prevSnippets => prevSnippets.filter(snippet => snippet.id !== id))
    
    try {
      const { error } = await supabase
        .from('code_snippets')
        .delete()
        .eq('id', id)
      
      if (error) throw error
    } catch (error) {
      console.error('Error deleting code snippet:', error)
      // If deletion failed, refresh the list to restore the item
      fetchCodeSnippets()
    }
  }

  // Copy code to clipboard
  const copyToClipboard = async (content) => {
    try {
      await navigator.clipboard.writeText(content)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  // Fetch code snippets on component mount
  useEffect(() => {
    fetchCodeSnippets()
  }, [])

  return (
    <div className="app">
      <h1>Code Storage</h1>
      
      {!isSupabaseConfigured && (
        <div className="config-notice">
          ⚠️ Configure your Supabase credentials in <code>.env.local</code> to save snippets
        </div>
      )}
      
      <div className="input-section">
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Paste your code here..."
        />
        <button 
          onClick={saveCodeSnippet} 
          disabled={loading || !code.trim()}
        >
          {loading ? 'Saving...' : 'Save'}
        </button>
      </div>

      <div className="snippets-section">
        {codeSnippets.map((snippet) => (
          <div key={snippet.id} className="code-snippet">
            <div className="snippet-header">
              <div className="snippet-actions">
                <button 
                  className="copy-btn"
                  onClick={() => copyToClipboard(snippet.content)}
                  title="Copy to clipboard"
                >
                  Copy
                </button>
                <button 
                  className="delete-btn"
                  onClick={() => deleteCodeSnippet(snippet.id)}
                  title="Delete snippet"
                >
                  Delete
                </button>
              </div>
            </div>
            <pre><code>{snippet.content}</code></pre>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
