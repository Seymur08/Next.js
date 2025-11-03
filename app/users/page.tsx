import UserCard from "@/components/users/UserCard";
import Link from "next/link";

const Users = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users")
    const data = await res.json();


    console.log(data)

    return (
        <div className="w-full h-screen grid grid-cols-4 gap-4 p-4">
            {data.map((user: any) => (
                <Link className="w-full h-full" href={`/users/${user.id}`} key={user.id}>
                    <UserCard user={user} />
                </Link>
            ))}
        </div>
    )
}

export default Users
