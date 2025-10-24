import Button from '../atoms/Button';
import Price from '../atoms/Price';
import RatingStars from './RatingStars';

export default function ProductCard({ product, onAdd }) {
  return (
    <article className="producto">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <Price value={product.price} />
      <Button className="btn-comprar" onClick={() => onAdd?.(product)}>
        Comprar
      </Button>
      <RatingStars />
    </article>
  );
}
