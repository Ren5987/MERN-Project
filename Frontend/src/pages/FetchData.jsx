import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const FetchData = () => {
    let [posts, setPosts] = useState([])
    let [length, setLength] = useState(20)

    useEffect(() => {
        let url = 'https://jsonplaceholder.typicode.com/posts'

        fetch(url)
            .then((response) => response.json())
            .then((data) => setPosts(data))
            .catch(error => console.log(error))
    }, [])

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-8 px-4">
            <div className="max-w-7xl mx-auto">
                
                {/* Header */}
                <div className="text-center mb-10">
                    <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-3">
                        📝 Blog Posts
                    </h1>
                    <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto mb-4 rounded-full"></div>
                    <p className="text-gray-600 font-medium">
                        Showing {posts.slice(0, length).length} of {posts.length} posts
                    </p>
                    
                    {/* Stats Badge */}
                    <div className="inline-flex items-center gap-2 mt-3 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-md border border-indigo-100">
                        <span className="text-xs font-bold text-indigo-600">📊</span>
                        <span className="text-xs font-semibold text-gray-700">
                            {length > posts.length ? posts.length : length} posts loaded
                        </span>
                        <span className="w-px h-4 bg-gray-300"></span>
                        <span className="text-xs text-gray-500">
                            {posts.length - length > 0 ? `${posts.length - length} more available` : 'All posts loaded'}
                        </span>
                    </div>
                </div>

                {/* Posts Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {
                        posts.slice(0, length).map((post) => {
                            return (
                                <Link 
                                    to={`/post/${post.id}`} 
                                    key={post.id}
                                    className="group bg-white/80 backdrop-blur-sm shadow-lg rounded-2xl border border-indigo-100 p-6 hover:shadow-2xl hover:scale-105 hover:border-indigo-300 transition-all duration-300 hover:bg-white/95"
                                >
                                    <div className="flex items-start gap-3 mb-3">
                                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                                            <span className="text-indigo-600 font-extrabold text-sm">
                                                #{post.id}
                                            </span>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                                                    POST
                                                </span>
                                                <span className="text-xs text-gray-400">
                                                    ID: {post.id}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <h2 className="font-bold text-gray-800 text-base line-clamp-2 group-hover:text-indigo-600 transition-colors duration-300 mb-2">
                                        {post.title}
                                    </h2>
                                    
                                    <p className="text-gray-500 text-sm line-clamp-2 mb-4">
                                        {post.body || 'Click to read full post...'}
                                    </p>

                                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                                        <span className="text-xs text-gray-400">
                                            📖 Read more
                                        </span>
                                        <span className="text-indigo-600 group-hover:translate-x-1 transition-transform duration-300">
                                            →
                                        </span>
                                    </div>
                                </Link>
                            )
                        })
                    }
                </div>

                {/* Controls Section */}
                <div className="bg-white/80 backdrop-blur-sm shadow-xl rounded-3xl border border-indigo-100 p-6 md:p-8">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <span className="text-sm font-semibold text-gray-700">
                                Showing:
                            </span>
                            <span className="bg-gradient-to-r from-indigo-100 to-purple-100 px-4 py-1 rounded-full font-extrabold text-indigo-700">
                                {posts.slice(0, length).length}
                            </span>
                            <span className="text-sm text-gray-400">
                                of {posts.length} posts
                            </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            {/* Show Less Button */}
                            {length > 20 && (
                                <button 
                                    onClick={() => { setLength(length - 20) }}
                                    className="bg-white/80 backdrop-blur-sm text-gray-700 font-semibold px-6 py-2.5 rounded-xl border-2 border-gray-200 hover:border-indigo-400 hover:bg-indigo-50 transition-all duration-300 flex items-center gap-2 hover:scale-105"
                                >
                                    <span>⬆</span>
                                    Show Less
                                    <span className="text-xs text-gray-400">(-20)</span>
                                </button>
                            )}

                            {/* Show More Button */}
                            {length < posts.length && (
                                <button 
                                    onClick={() => { setLength(length + 20) }}
                                    className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold px-8 py-2.5 rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 border-0 flex items-center gap-2"
                                >
                                    <span>📖</span>
                                    Show More
                                    <span className="text-xs text-white/80">(+20)</span>
                                </button>
                            )}

                            {/* Load All Button */}
                            {length < posts.length && length + 20 < posts.length && (
                                <button 
                                    onClick={() => { setLength(posts.length) }}
                                    className="bg-white/80 backdrop-blur-sm text-indigo-600 font-semibold px-4 py-2.5 rounded-xl border-2 border-indigo-200 hover:bg-indigo-50 transition-all duration-300 hover:scale-105 text-sm"
                                >
                                    Load All
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-4">
                        <div className="flex justify-between text-xs text-gray-400 mb-1">
                            <span>Progress</span>
                            <span>{Math.round((posts.slice(0, length).length / posts.length) * 100)}%</span>
                        </div>
                        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                                className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full transition-all duration-500"
                                style={{ width: `${(posts.slice(0, length).length / posts.length) * 100}%` }}
                            ></div>
                        </div>
                    </div>
                </div>

                {/* Empty State */}
                {posts.length === 0 && (
                    <div className="text-center py-20">
                        <div className="text-6xl mb-4">📭</div>
                        <h3 className="text-xl font-bold text-gray-700">No posts found</h3>
                        <p className="text-gray-500 mt-2">Please check back later.</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default FetchData