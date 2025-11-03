import React from 'react'

// 1️⃣ Əvvəlcə user üçün tip (type) təyin edirik
type User = {
    id: number | string
    name: string
    email: string
}

// 2️⃣ Sonra komponentdə bu tipi istifadə edirik
const UserCard = ({ user }: { user: User }) => {
    return (
        <div className="w-full h-full border p-4 rounded shadow">
            <h2 className="text-xl font-bold mb-2">{user.name}</h2>
            <p className="text-gray-600">{user.email}</p>
        </div>
    )
}

export default UserCard
