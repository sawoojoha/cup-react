import React, { useState } from 'react';
import styles from './TagList.module.css'; // CSS 모듈을 임포트

const TagList = () => {
  const [tags, setTags] = useState(['React', 'JavaScript', 'Node.js', 'CSS', 'HTML']);

  // 태그 삭제 함수
  const handleDeleteTag = (tag) => {
    setTags((prevTags) => prevTags.filter((t) => t !== tag));
  };

  return (
    <div className={styles.tagContainer}>
      {tags.map((tag, index) => (
        <button key={index} className={styles.tagButton}>
          {tag}
          <span className={styles.deleteIcon} onClick={() => handleDeleteTag(tag)}></span>
        </button>
      ))}
    </div>
  );
};

export default TagList;