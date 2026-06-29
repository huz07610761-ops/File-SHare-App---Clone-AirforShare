'use client'

import { nanoid } from 'nanoid'
import React, { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'

export default function Home() {
  const [file, setFile] = useState(null)
  const [text, setText] = useState('') // Text share ke liye
  const [previewUrl, setPreviewUrl] = useState('') // Image preview ke liye
  const [uploading, setUploading] = useState(false)
  const [shareData, setShareData] = useState(null) // Final share data
  const [recentFiles, setRecentFiles] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    getFilesFromDB()
  }, [])

  const getFilesFromDB = async () => {
    const { data, error } = await supabase
   .from('uploads')
   .select('id, file_name, file_url, text_content, created_at')
   .order('created_at', { ascending: false })
   .limit(10)

    if (!error) setRecentFiles(data)
  }

  // File select karte hi preview dikhao
  function handleFileChange(e) {
    const selectFile = e.target.files[0]
    if (!selectFile) return

    if (selectFile.size > 50 * 1024 * 1024) {
      setError('File size too large. Max 50MB allowed')
      setFile(null)
      setPreviewUrl('')
      return
    }

    setFile(selectFile)
    setError("")

    // Image hai to preview banao
    if (selectFile.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreviewUrl(reader.result)
      }
      reader.readAsDataURL(selectFile)
    } else {
      setPreviewUrl('')
    }
  }

const handleSubmit = async (e) => {
  e.preventDefault()

  if (!file &&!text.trim()) {
    return setError("Please select a file or enter text")
  }

  setUploading(true)
  setError("")

  const id = nanoid(10)
  let fileUrl = null
  let fileName = null

  try {
    if (file) {
      const filePath = id + "-" + file.name
      const { error: uploadError } = await supabase.storage.from('files').upload(filePath, file)
      if (uploadError) throw uploadError

      const { data: { publicUrl } } = supabase.storage.from('files').getPublicUrl(filePath)
      if (!publicUrl) throw new Error("Failed to get file URL")

      fileUrl = publicUrl
      fileName = file.name
    }

    // Agar file nahi hai to default naam de do
    const { error: dbError } = await supabase.from('uploads').insert({
      id: id,
      file_name: fileName || 'Text Share', // <-- ye line change ki
      file_url: fileUrl, // null ho sakta hai
      text_content: text.trim() || null,
      expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
    })

    if (dbError) throw dbError

    const link = window.location.origin + "?id=" + id
    setShareData({
      id,
      link,
      fileUrl,
      fileName: fileName || 'Text Share',
      textContent: text.trim(),
      isImage: file?.type.startsWith('image/')
    })

    await getFilesFromDB()
    setFile(null)
    setText('')
    setPreviewUrl('')
    e.target.reset()

  } catch (err) {
    setError(err.message)
  } finally {
    setUploading(false)
  }
}

  const copyLink = (id) => {
    const link = window.location.origin + "?id=" + id
    navigator.clipboard.writeText(link)
    alert("Link copied!")
  }

  // URL se id nikal ke data fetch karo
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const shareId = urlParams.get('id')
    if (shareId) {
      fetchSharedData(shareId)
    }
  }, [])

  const fetchSharedData = async (id) => {
    const { data, error } = await supabase
   .from('uploads')
   .select('*')
   .eq('id', id)
   .single()

    if (error ||!data) {
      setError('Share not found')
    } else if (new Date(data.expires_at) < new Date()) {
      setError('Share has expired')
    } else {
      setShareData({
        id: data.id,
        link: window.location.href,
        fileUrl: data.file_url,
        fileName: data.file_name,
        textContent: data.text_content,
        isImage: data.file_url?.match(/\.(jpg|jpeg|png|gif|webp)$/i)
      })
    }
  }

  return (
      <div className="w-full max-w-2xl bg-white p-6 rounded-xl shadow-lg mx-auto">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
          AirForShare Clone
        </h1>
        <p className="text-center text-gray-500 mb-6">Share files & text instantly</p>

        {/* Share View - Agar link se aaye ho */}
        {shareData && (
          <div className="mb-8 p-6 bg-blue-50 rounded-lg border-2 border-blue-200">
            <h2 className="text-xl font-semibold mb-4 text-blue-900">Shared Content</h2>

            {/* Text dikhao */}
            {shareData.textContent && (
              <div className="mb-4 p-4 bg-white rounded border">
                <p className="text-gray-800 whitespace-pre-wrap">{shareData.textContent}</p>
              </div>
            )}

            {/* Image dikhao */}
            {shareData.isImage && shareData.fileUrl && (
              <img
                src={shareData.fileUrl}
                alt={shareData.fileName}
                className="w-full rounded-lg mb-4 max-h-96 object-contain"
              />
            )}

            {/* File download button */}
            {shareData.fileUrl &&!shareData.isImage && (
              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-2">{shareData.fileName}</p>
                <a
                  href={shareData.fileUrl}
                  download={shareData.fileName}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg inline-block hover:bg-blue-700"
                >
                  Download File
                </a>
              </div>
            )}

            <button
              onClick={() => {
                setShareData(null)
                window.history.pushState({}, '', '/')
              }}
              className="text-sm text-blue-600 hover:underline"
            >
              ← Create new share
            </button>
          </div>
        )}

        {/* Upload Form - Jab share view nahi hai */}
        {!shareData && (
          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Text Input */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Share Text
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type or paste your text here..."
                className="w-full border text-black border-gray-300 rounded-lg p-3 min-h-[100px] focus:ring-2 focus:ring-blue-500"
                disabled={uploading}
              />
            </div>

            {/* File Input */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Or Upload File
              </label>
              <input
                type="file"
                className="w-full border text-black border-gray-300 rounded-lg p-2 file:bg-blue-600 file:text-white file:border-0 file:px-4 file:py-2 file:rounded-md file:cursor-pointer file:mr-4 cursor-pointer"
                onChange={handleFileChange}
                disabled={uploading}
              />
            </div>

            {/* Image Preview */}
            {previewUrl && (
              <div className="border rounded-lg p-2">
                <p className="text-sm text-gray-600 mb-2">Preview:</p>
                <img src={previewUrl} alt="Preview" className="w-full max-h-60 object-contain rounded" />
              </div>
            )}

            {file &&!previewUrl && (
              <p className="text-sm text-gray-600">Selected: {file.name}</p>
            )}

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button
              type="submit"
              disabled={uploading || (!file &&!text.trim())}
              className={`w-full ${uploading || (!file &&!text.trim())? 'bg-blue-600/50 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 cursor-pointer'} text-white py-3 rounded-lg font-medium transition`}
            >
              {uploading? 'Creating Share Link...' : 'Create Share Link'}
            </button>
          </form>
        )}

        {/* Recent Shares */}
        {recentFiles.length > 0 &&!shareData && (
          <div className="mt-8">
            <h3 className="text-gray-700 font-medium mb-3">Recent Shares</h3>
            <div className="space-y-2">
              {recentFiles.map((item) => (
                <div key={item.id} className="p-3 bg-gray-50 rounded-lg flex justify-between items-center">
                  <div className="flex-1">
                    <p className="text-sm text-gray-800 truncate">
                      {item.text_content? item.text_content.substring(0, 50) + '...' : item.file_name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(item.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <button
                    onClick={() => copyLink(item.id)}
                    className="text-blue-600 text-xs hover:underline ml-2"
                  >
                    Copy
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
  )
}
