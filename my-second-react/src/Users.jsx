import { use } from "react";
import User from "./User";

export default function Users({ fetchUsers }) {
    const users = use(fetchUsers);
    return (
        <div>
            <h2>Users: {users.length}</h2>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)'
            }}>
                {
                    users.map(user => <User key={user.id} user={user}></User>)
                }
            </div>
        </div>
    )
}