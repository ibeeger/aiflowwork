import styles from './Card.module.css';
import IconHomeWork from './assets/IconHomeWork.svg';

const typeClassMap = {
  col: styles.col,
  flex: styles.flex,
};

export default function Card({ type = 'col', children = '录播课', icon = IconHomeWork, onClick, ...rest }) {
  const typeClass = typeClassMap[type] || typeClassMap.col;

  return (
    <div
      className={`${styles.card} ${typeClass}`}
      onClick={onClick}
      {...rest}
    >
      <img className={styles.icon} src={icon} alt="" />
      <span className={styles.label}>{children}</span>
    </div>
  );
}
