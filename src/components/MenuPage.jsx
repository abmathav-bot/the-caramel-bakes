import { useState } from 'react'
import CategoryTabs from './CategoryTabs'
import chocolateTruffleImg from '../assets/cake-chocolate-truffle.png'
import strawberryImg from '../assets/cake-strawberry.png'
import butterscotchImg from '../assets/cake-butterscotch.png'
import blueberryCheeseImg from '../assets/cake-blueberry-cheese.png'
import {
  BurgerIcon,
  CakeSliceIcon,
  CartIcon,
  CupcakeIcon,
  FriesIcon,
  HeartIcon,
  PastaIcon,
  PizzaIcon,
  ShakeIcon,
} from './Icons'
import './MenuPage.css'

const MENU_ITEMS = {
  Cakes: [
    {
      id: 'chocolate-truffle',
      name: 'Chocolate Truffle Cake',
      price: 799,
      unit: '1 kg',
      image: chocolateTruffleImg,
      gradient: 'linear-gradient(135deg, #6b3a1f 0%, #3c2415 100%)',
    },
    {
      id: 'strawberry',
      name: 'Strawberry Cake',
      price: 749,
      unit: '1 kg',
      image: strawberryImg,
      gradient: 'linear-gradient(135deg, #ffd1dc 0%, #f48fb1 100%)',
    },
    {
      id: 'butterscotch',
      name: 'Butterscotch Cake',
      price: 699,
      unit: '1 kg',
      image: butterscotchImg,
      gradient: 'linear-gradient(135deg, #f3dcb0 0%, #c9973f 100%)',
    },
    {
      id: 'blueberry-cheese',
      name: 'Blueberry Cheese Cake',
      price: 859,
      unit: '1 kg',
      image: blueberryCheeseImg,
      gradient: 'linear-gradient(135deg, #cdb8f5 0%, #6a4fa0 100%)',
    },
  ],
  Pizzas: [
    {
      id: 'margherita',
      name: 'Classic Margherita Pizza',
      price: 249,
      unit: 'Medium',
      Icon: PizzaIcon,
      gradient: 'linear-gradient(135deg, #ffe0b2 0%, #e65100 100%)',
    },
    {
      id: 'paneer-tikka',
      name: 'Paneer Tikka Pizza',
      price: 329,
      unit: 'Medium',
      Icon: PizzaIcon,
      gradient: 'linear-gradient(135deg, #ffd59e 0%, #c85a17 100%)',
    },
    {
      id: 'veggie-supreme',
      name: 'Farmhouse Veggie Pizza',
      price: 299,
      unit: 'Medium',
      Icon: PizzaIcon,
      gradient: 'linear-gradient(135deg, #dcedc8 0%, #558b2f 100%)',
    },
  ],
  Burgers: [
    {
      id: 'classic-veg-burger',
      name: 'Crispy Veg Burger',
      price: 149,
      unit: 'Single',
      Icon: BurgerIcon,
      gradient: 'linear-gradient(135deg, #ffe082 0%, #bf6c19 100%)',
    },
    {
      id: 'cheese-melt-burger',
      name: 'Double Cheese Melt Burger',
      price: 189,
      unit: 'Single',
      Icon: BurgerIcon,
      gradient: 'linear-gradient(135deg, #fff3cd 0%, #d48806 100%)',
    },
    {
      id: 'paneer-crunch-burger',
      name: 'Peri-Peri Paneer Burger',
      price: 199,
      unit: 'Single',
      Icon: BurgerIcon,
      gradient: 'linear-gradient(135deg, #ffccbc 0%, #b71c1c 100%)',
    },
  ],
  Pasta: [
    {
      id: 'alfredo-pasta',
      name: 'Creamy Alfredo Pasta',
      price: 229,
      unit: 'Bowl',
      Icon: PastaIcon,
      gradient: 'linear-gradient(135deg, #fff8e1 0%, #d4a359 100%)',
    },
    {
      id: 'arrabbiata-pasta',
      name: 'Spicy Arrabbiata Pasta',
      price: 219,
      unit: 'Bowl',
      Icon: PastaIcon,
      gradient: 'linear-gradient(135deg, #ffcdd2 0%, #c62828 100%)',
    },
    {
      id: 'pink-sauce-pasta',
      name: 'Rose Pink Sauce Pasta',
      price: 249,
      unit: 'Bowl',
      Icon: PastaIcon,
      gradient: 'linear-gradient(135deg, #f8bbd0 0%, #ad1457 100%)',
    },
  ],
  Shakes: [
    {
      id: 'belgian-choco-shake',
      name: 'Belgian Chocolate Shake',
      price: 169,
      unit: '350 ml',
      Icon: ShakeIcon,
      gradient: 'linear-gradient(135deg, #8d6e63 0%, #3e2723 100%)',
    },
    {
      id: 'caramel-oreo-shake',
      name: 'Caramel Oreo Thickshake',
      price: 179,
      unit: '350 ml',
      Icon: ShakeIcon,
      gradient: 'linear-gradient(135deg, #f3dcb0 0%, #7a4f1e 100%)',
    },
    {
      id: 'strawberry-shake',
      name: 'Fresh Strawberry Shake',
      price: 159,
      unit: '350 ml',
      Icon: ShakeIcon,
      gradient: 'linear-gradient(135deg, #f8bbd0 0%, #d81b60 100%)',
    },
  ],
  Snacks: [
    {
      id: 'peri-peri-fries',
      name: 'Peri-Peri French Fries',
      price: 119,
      unit: 'Regular',
      Icon: FriesIcon,
      gradient: 'linear-gradient(135deg, #fff59d 0%, #f57f17 100%)',
    },
    {
      id: 'garlic-bread',
      name: 'Cheesy Garlic Bread',
      price: 149,
      unit: '4 pcs',
      Icon: FriesIcon,
      gradient: 'linear-gradient(135deg, #f5e1a4 0%, #a9741f 100%)',
    },
    {
      id: 'veg-nuggets',
      name: 'Crispy Cheese Bites',
      price: 139,
      unit: '6 pcs',
      Icon: FriesIcon,
      gradient: 'linear-gradient(135deg, #ffe0b2 0%, #bf360c 100%)',
    },
  ],
  Desserts: [
    {
      id: 'choco-cupcake',
      name: 'Caramel Swirl Cupcake',
      price: 89,
      unit: 'Piece',
      Icon: CupcakeIcon,
      gradient: 'linear-gradient(135deg, #f3dcb0 0%, #b5812f 100%)',
    },
    {
      id: 'lava-cake',
      name: 'Warm Choco Lava Cake',
      price: 129,
      unit: 'Piece',
      Icon: CakeSliceIcon,
      gradient: 'linear-gradient(135deg, #6d4c41 0%, #2c1c10 100%)',
    },
    {
      id: 'brownie-fudge',
      name: 'Walnut Fudge Brownie',
      price: 139,
      unit: 'Piece',
      Icon: CupcakeIcon,
      gradient: 'linear-gradient(135deg, #a1887f 0%, #4e342e 100%)',
    },
  ],
}

function MenuPage({ onBackHome }) {
  const [activeCategory, setActiveCategory] = useState('Cakes')
  const [likedIds, setLikedIds] = useState({})
  const items = MENU_ITEMS[activeCategory] ?? []

  const toggleLike = (id) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <main className="menu-page" aria-labelledby="menu-page-heading">
      <div className="menu-page__header">
        <button type="button" className="menu-page__back" onClick={onBackHome}>
          ← Back to Home
        </button>
        <p className="menu-page__eyebrow">
          <span className="menu-page__rule" aria-hidden="true" />
          THE CARAMEL BAKES
          <span className="menu-page__rule" aria-hidden="true" />
        </p>
        <h1 className="menu-page__title" id="menu-page-heading">
          Explore Our <span>Full Menu</span>
        </h1>
        <p className="menu-page__subtitle">
          Pick a category below to browse our freshly baked cakes, cafe bites, and sweet treats.
        </p>
      </div>

      <CategoryTabs active={activeCategory} onSelect={setActiveCategory} />

      <section className="menu-page__section" aria-label={activeCategory}>
        <h2 className="menu-page__category-title">{activeCategory}</h2>
        <div className="menu-page__grid">
          {items.map((item) => {
            const liked = Boolean(likedIds[item.id])
            const ItemIcon = item.Icon
            return (
              <article className="cake-card" key={item.id}>
                <div className="cake-card__image" style={{ background: item.gradient }}>
                  {item.image ? (
                    <img
                      className="cake-card__img"
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <span className="cake-card__emoji">
                      <ItemIcon size={54} />
                    </span>
                  )}
                  <button
                    type="button"
                    className={`cake-card__like${liked ? ' is-liked' : ''}`}
                    aria-label="Add to favourites"
                    onClick={() => toggleLike(item.id)}
                  >
                    <HeartIcon size={16} filled={liked} />
                  </button>
                </div>
                <h3 className="cake-card__name">{item.name}</h3>
                <p className="cake-card__price">
                  ₹{item.price} <span>/ {item.unit}</span>
                </p>
                <button type="button" className="cake-card__order">
                  <CartIcon size={16} /> Order Now
                </button>
              </article>
            )
          })}
        </div>
      </section>
    </main>
  )
}

export default MenuPage
