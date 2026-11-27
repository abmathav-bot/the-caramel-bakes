import { useState } from 'react'
import chocolateTruffleImg from '../assets/cake-chocolate-truffle.png'
import strawberryImg from '../assets/cake-strawberry.png'
import butterscotchImg from '../assets/cake-butterscotch.png'
import blueberryCheeseImg from '../assets/cake-blueberry-cheese.png'
import { CartIcon, HeartIcon, LeafIcon } from './Icons'
import './BestsellingCakes.css'

const CAKES = [
  {
    id: 'chocolate-truffle',
    name: 'Chocolate Truffle Cake',
    price: 799,
    image: chocolateTruffleImg,
    gradient: 'linear-gradient(135deg, #6b3a1f 0%, #3c2415 100%)',
  },
  {
    id: 'strawberry',
    name: 'Strawberry Cake',
    price: 749,
    image: strawberryImg,
    gradient: 'linear-gradient(135deg, #ffd1dc 0%, #f48fb1 100%)',
  },
  {
    id: 'butterscotch',
    name: 'Butterscotch Cake',
    price: 699,
    image: butterscotchImg,
    gradient: 'linear-gradient(135deg, #f3dcb0 0%, #c9973f 100%)',
  },
  {
    id: 'blueberry-cheese',
    name: 'Blueberry Cheese Cake',
    price: 859,
    image: blueberryCheeseImg,
    gradient: 'linear-gradient(135deg, #cdb8f5 0%, #6a4fa0 100%)',
  },
]

function CakeCard({ cake }) {
  const [liked, setLiked] = useState(false)

  return (
    <article className="cake-card">
      <div className="cake-card__image" style={{ background: cake.gradient }}>
        <img
          className="cake-card__img"
          src={cake.image}
          alt={cake.name}
          loading="lazy"
          decoding="async"
        />
        <button
          type="button"
          className={`cake-card__like${liked ? ' is-liked' : ''}`}
          aria-label="Add to favourites"
          onClick={() => setLiked((v) => !v)}
        >
          <HeartIcon size={16} filled={liked} />
        </button>
      </div>
      <h3 className="cake-card__name">{cake.name}</h3>
      <p className="cake-card__price">
        ₹{cake.price} <span>/ 1 kg</span>
      </p>
      <button type="button" className="cake-card__order">
        <CartIcon size={16} /> Order Now
      </button>
    </article>
  )
}

function BestsellingCakes() {
  return (
    <section className="bestsellers" id="menu">
      <h2 className="bestsellers__heading">
        <LeafIcon size={22} className="bestsellers__leaf" /> Our Bestselling Cakes{' '}
        <LeafIcon size={22} className="bestsellers__leaf" />
      </h2>
      <div className="bestsellers__grid">
        {CAKES.map((cake) => (
          <CakeCard key={cake.id} cake={cake} />
        ))}
      </div>
    </section>
  )
}

export default BestsellingCakes
