import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

const PostDetails = () => {
    let [post, setPost] = useState({})
    let [loading, setLoading] = useState(true)
    let [error, setError] = useState('')
    let { id } = useParams()

    useEffect(() => {
        let url = `https://jsonplaceholder.typicode.com/posts/${id}`
        axios.get(url)
            .then(response => {
                setPost(response.data)
                setLoading(false)
            })
            .catch(error => {
                console.log(error)
                setError('Failed to load post. Please try again.')
                setLoading(false)
            })
    }, [id])

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-8 px-4">
            <div className="max-w-4xl mx-auto">
                
                {/* Back Button */}
                <Link to="/fetch-data" className="inline-flex items-center gap-2 text-indigo-600 hover:text-purple-600 font-semibold mb-6 transition-colors group">
                    <span className="group-hover:-translate-x-1 transition-transform">←</span>
                    Back to Posts
                </Link>

                {/* Loading State */}
                {loading && (
                    <div className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-3xl border border-indigo-100 p-8 md:p-12 text-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-200/30 rounded-full translate-x-20 -translate-y-20"></div>
                        <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-200/30 rounded-full -translate-x-20 translate-y-20"></div>
                        
                        <div className="relative z-10">
                            <div className="inline-block">
                                <div className="w-16 h-16 border-4 border-indigo-200 rounded-full animate-spin border-t-indigo-600"></div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-700 mt-4">Loading post...</h3>
                            <p className="text-gray-500 text-sm mt-2">Please wait while we fetch the content</p>
                        </div>
                    </div>
                )}

                {/* Error State */}
                {error && !loading && (
                    <div className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-3xl border border-red-200 p-8 md:p-12 text-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-40 h-40 bg-red-200/30 rounded-full translate-x-20 -translate-y-20"></div>
                        <div className="absolute bottom-0 left-0 w-40 h-40 bg-pink-200/30 rounded-full -translate-x-20 translate-y-20"></div>
                        
                        <div className="relative z-10">
                            <div className="text-6xl mb-4">⚠️</div>
                            <h3 className="text-2xl font-bold text-red-600">Error Loading Post</h3>
                            <p className="text-gray-600 mt-2">{error}</p>
                            <Link to="/fetch-data">
                                <button className="mt-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-3 px-6 rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
                                    ← Back to Posts
                                </button>
                            </Link>
                        </div>
                    </div>
                )}

                {/* Post Content */}
                {!loading && !error && post && (
                    <div className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-3xl border border-indigo-100 p-6 md:p-10 relative overflow-hidden animate-fadeIn">
                        
                        {/* Decorative Elements */}
                        <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-200/30 rounded-full translate-x-20 -translate-y-20"></div>
                        <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-200/30 rounded-full -translate-x-20 translate-y-20"></div>
                        
                        <div className="relative z-10">
                            {/* Post Header */}
                            <div className="flex items-start justify-between mb-6 pb-6 border-b-2 border-gray-100">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                                            POST
                                        </span>
                                        <span className="text-xs text-gray-400">
                                            ID: {post.id}
                                        </span>
                                    </div>
                                    <h1 className="text-2xl md:text-3xl font-extrabold text-gray-800 leading-tight">
                                        {post.title}
                                    </h1>
                                </div>
                                <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                                    <span className="text-indigo-600 font-bold text-sm">#{post.id}</span>
                                </div>
                            </div>

                            {/* Post Body */}
                            <div className="prose max-w-none">
                                <p className="text-gray-700 leading-relaxed text-base md:text-lg whitespace-pre-wrap">
                                    {post.body}
                                </p>
                            </div>

                            {/* Post Footer */}
                            <div className="mt-8 pt-6 border-t-2 border-gray-100 flex flex-wrap items-center justify-between gap-4">
                                <div className="flex items-center gap-4">
                                    <span className="text-xs text-gray-400">📅 Published</span>
                                    <span className="text-xs font-semibold text-gray-600">
                                        {new Date().toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        })}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-gray-400">Share:</span>
                                    <button className="text-gray-400 hover:text-indigo-600 transition-colors text-sm">📧</button>
                                    <button className="text-gray-400 hover:text-indigo-600 transition-colors text-sm">🐦</button>
                                    <button className="text-gray-400 hover:text-indigo-600 transition-colors text-sm">📘</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Related Posts Suggestion */}
                {!loading && !error && post && (
                    <div className="mt-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-indigo-100 p-4 text-center hover:shadow-lg transition-shadow">
                        <p className="text-sm text-gray-500">
                            📖 Enjoyed this post?{' '}
                            <Link to="/fetch-data" className="font-bold text-indigo-600 hover:text-purple-600 transition-colors">
                                Browse more articles
                            </Link>
                        </p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default PostDetails