import React from 'react';
import styles from './Card.module.css';
import IconHomeWork from './assets/IconHomeWork.svg';

/**
 * Card 组件
 * @param {Object} props
 * @param {'col' | 'flex'} [props.type='col'] - 布局类型，col 为纵向排列，flex 为横向排列
 * @param {React.ReactNode} [props.icon] - 自定义图标，默认使用 IconHomeWork
 * @param {string} [props.title] - 卡片标题文字
 * @param {string} [props.className] - 自定义类名
 * @param {Function} [props.onClick] - 点击事件回调
 */
const Card = ({ type = 'col', icon, title = '录播课', className, onClick }) => {
  const cardClass = [
    styles.card,
    type === 'flex' ? styles.cardFlex : styles.cardCol,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={cardClass} onClick={onClick}>
      <div className={styles.icon}>
        {icon || <IconHomeWork width={36} height={36} />}
      </div>
      <span className={styles.title}>{title}</span>
    </div>
  );
};

export default Card;
