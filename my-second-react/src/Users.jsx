import { use } from "react"

export default function Users({ fetchUsers }) {
    const users = use(fetchUsers);
    return <h2>Users: {users.length}</h2>
}