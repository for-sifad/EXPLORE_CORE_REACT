import { use } from "react"
import Post from "./Post";

export default function Posts({ postPromise }) {
    const posts = use(postPromise);
    return  <div>
                <h2>Posts: {posts.length}</h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)'
                }}>
                    {
                        posts.map(post => <Post key={post.id} post={post}></Post>)
                    }
                </div>
            </div>
}