'use client'

import { supabase } from '@/app/lib/supabase'
import { useEffect, useState, use } from 'react'

export default function FilePage({ params }) {
  // Next.js 14+ me params unwrap karna padta hai
  const { id } = use(params)

  const [file, setFile] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getFile()
  }, [id]) // id use karo, params.id nahi

  const getFile = async () => {
    const { data, error } = await supabase
   .from('uploads')
   .select('*')
   .eq('id', id) // id use karo
   .single()

    if (error ||!data) {
      setError('File not found')
    } else if (new Date(data.expires_at) < new Date()) {
      setError('File has expired')
    } else {
      setFile(data)
    }
    setLoading(false)
  }

  if (loading) return <div className="text-center mt-20">Loading...</div>
  if (error) return <div className="text-center mt-20 text-red-500">{error}</div>

  return (
    <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded-xl shadow-lg text-center">
      <h1 className="text-xl font-semibold mb-4">{file.file_name}</h1>
      <a
        href={file.file_url}
        download={file.file_name}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg inline-block hover:bg-blue-700"
      >
        Download File
      </a>
      <p className="text-xs text-gray-500 mt-4">
        Expires: {new Date(file.expires_at).toLocaleString()}
      </p>
    </div>
  )
}
