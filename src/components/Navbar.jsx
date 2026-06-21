import React from 'react'

const Navbar = () => {
    return (
        <header className="bg-gradient-to-r from-purple-900 to-indigo-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center gap-4">
                        <div className="text-2xl font-extrabold tracking-tight">Digital Heroes</div>
                        <span className="hidden sm:inline text-sm text-slate-300">Password Manager</span>
                    </div>

                    {/* Navigation removed: no separate pages available in this project */}
                </div>
            </div>
        </header>
    )
}

export default Navbar
