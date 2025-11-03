"use client"
import React from 'react'

const Error = ({ error, reset }: {
    error: Error & { digest?: string };
    reset: () => void
}) => {
    return (
        <div className="w-full h-screen flex justify-center items-center text-2xl">
            there a problem: {error.message}
            <button className='bg-blue-400 ' onClick={reset}> Reolad page</button>
        </div>
    )
}

export default Error
