
const HomePage = async () => {
  // const res = await fetch("https://jsonplaceholder.typicode.com/users", {cache: 'no-store'} ) 
  // datani cache de saxlamasinin qarsisini alir responce saxliyir 

  const res = await fetch("https://jsonplaceholder.typicode.com/users")
  const data = await res.json();


  console.log(data)

  return (
    <div className="w-full h-screen grid grid-cols-4 gap-4 p-4">
      {data.map((user: any) => (
        <div key={user.id} className="border p-4 rounded shadow">
          <h2 className="text-xl font-bold mg-2">{user.name}</h2>
          <p className="text-gray-600">{user.email}</p>
        </div>
      ))}
    </div>
  )
}

export default HomePage
