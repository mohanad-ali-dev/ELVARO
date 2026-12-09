import { Link } from 'react-router-dom'
import { formatPrice } from '../../data/site.js'
import { productById } from '../../data/products.js'
import { useStore } from '../../context/StoreContext.jsx'
import QuantityStepper from '../common/QuantityStepper.jsx'

export default function CartLine({ item }) {
  const { updateQuantity, removeItem } = useStore()
  const product = productById(item.productId)
  if (!product) return null
  const color = product.colors.find((entry) => entry.key === item.color)
  const lineTotal = product.price * item.quantity

  return (
    <div className="cart-line">
      <Link to={`/product/${product.slug}`} className="cart-line__image">
        <picture>
          <source srcSet={product.image.replace('.jpg', '.webp')} type="image/webp" />
          <img src={product.image} alt={product.imageAlt} width="150" height="188" loading="lazy" />
        </picture>
      </Link>
      <div className="cart-line__details">
        <div className="cart-line__head">
          <div>
            <p className="cart-line__collection">{product.category}</p>
            <h2>
              <Link to={`/product/${product.slug}`}>{product.name}</Link>
            </h2>
          </div>
          <p className="cart-line__price">{formatPrice(lineTotal)}</p>
        </div>
        <p className="cart-line__variant">
          Colour: {color?.name ?? 'Obsidian'} <span aria-hidden="true">·</span> Size: {item.size}
        </p>
        <div className="cart-line__actions">
          <QuantityStepper
            value={item.quantity}
            onChange={(value) => updateQuantity(item.key, value)}
            label={`Quantity for ${product.name}`}
            compact
          />
          <Link className="text-button" to={`/product/${product.slug}`}>
            Edit selection
          </Link>
          <button type="button" className="text-button" onClick={() => removeItem(item.key)}>
            Remove
          </button>
        </div>
        <p className="cart-line__unit">{formatPrice(product.price)} each</p>
      </div>
    </div>
  )
}
