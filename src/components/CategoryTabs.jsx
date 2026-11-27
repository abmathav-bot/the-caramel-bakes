import { useState } from 'react'
import {
  BurgerIcon,
  CakeIcon,
  CupcakeIcon,
  FriesIcon,
  PastaIcon,
  PizzaIcon,
  ShakeIcon,
} from './Icons'
import './CategoryTabs.css'

const CATEGORIES = [
  { Icon: CakeIcon, label: 'Cakes' },
  { Icon: PizzaIcon, label: 'Pizzas' },
  { Icon: BurgerIcon, label: 'Burgers' },
  { Icon: PastaIcon, label: 'Pasta' },
  { Icon: ShakeIcon, label: 'Shakes' },
  { Icon: FriesIcon, label: 'Snacks' },
  { Icon: CupcakeIcon, label: 'Desserts' },
]

function CategoryTabs({ active: controlledActive, onSelect }) {
  const [internalActive, setInternalActive] = useState('Cakes')
  const active = controlledActive ?? internalActive

  const handleSelect = (label) => {
    if (onSelect) {
      onSelect(label)
    } else {
      setInternalActive(label)
    }
  }

  return (
    <nav className="category-tabs" aria-label="Menu categories">
      {CATEGORIES.map(({ Icon, label }) => (
        <button
          key={label}
          type="button"
          className={`category-tabs__item${active === label ? ' is-active' : ''}`}
          onClick={() => handleSelect(label)}
        >
          <span className="category-tabs__icon">
            <Icon size={24} />
          </span>
          <span>{label}</span>
        </button>
      ))}
    </nav>
  )
}

export default CategoryTabs
