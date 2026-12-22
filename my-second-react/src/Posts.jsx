import { use } from "react"

export default function Posts({ postPromise }) {
    const posts = use(postPromise);
    return <h2>Posts: {posts.length}</h2>
}