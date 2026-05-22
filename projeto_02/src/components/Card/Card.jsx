import styles from './Card.module.css'

const Card = ({ title, description, imageUrl }) => {
  return (
    <div className={styles.card}>
        <img src={imageUrl} alt={title}/>
    <div className={styles.content}>
        <h2>{title}</h2>
        <p>{description}</p>
        <button type='button'>Saiba mais</button>
    </div>
    </div>
  )
}

export default Card
