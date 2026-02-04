import React, { useState, useEffect } from 'react';
import PostCard from '../PostCard/PostCard';
import './Posts.css';

const Posts = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(res => res.json())
      .then(data => setPosts(data.slice(0,15)));
  }, []);

  return (
    <main className="posts">
      <div className="posts__container">
        {posts.map(item => (
          <PostCard key={item.id} title={item.title} body={item.body} />
        ))}
      </div>
    </main>
  );
};

export default Posts;