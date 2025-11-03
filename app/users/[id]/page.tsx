import UserCard from '@/components/users/UserCard';
import React from 'react'

const UserDetails = async ({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params

    const res = await fetch("https://jsonplaceholder.typicode.com/users/" + id)
    const data = await res.json();


    console.log(data)
    return (
        <div className="w-full h-screen flex justify-center items-center text-2xl">
            <UserCard user={data} />
        </div>
    )
}

export default UserDetails
