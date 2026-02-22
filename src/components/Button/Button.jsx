import React from 'react';
import styles from './Button.module.css';

const Button = ({ type = 'default', children = '按钮', className, ...props }) => {
  const typeClass = type === 'warning' ? styles.warning : styles.default;

  return (
    <button
      className={`${styles.button} ${typeClass}${className ? ` ${className}` : ''}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
