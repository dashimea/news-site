import React from 'react';
import './PostCard.css';

const PostCard = ({ title, body }) => {
  return (
    <article className="post-card">
      <h2 className="post-card__title">{title}</h2>
      <p className="post-card__text">{body}</p>
    </article>
  );
};

export default PostCard;