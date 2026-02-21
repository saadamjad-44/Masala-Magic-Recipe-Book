import React from 'react';
import Link from '@docusaurus/Link';
import type {ReactNode} from 'react';

function HeroSection(): ReactNode {
  return (
    <header className="hero">
      <h1 className="hero__title">Masala Magic Recipe Book</h1>
      <p className="hero__subtitle">50 Delicious Recipes for Every Occasion</p>
      <div style={{marginTop: '2rem'}}>
        <Link
          className="button button--primary button--lg"
          to="/breakfast"
          style={{marginRight: '1rem', background: 'white', color: '#ff6b35'}}>
          Browse Recipes
        </Link>
        <Link
          className="button button--secondary button--lg"
          to="/about"
          style={{border: '2px solid white', color: 'white'}}>
          About
        </Link>
      </div>
    </header>
  );
}

function CategoryCard({icon, title, description, link}: {icon: string; title: string; description: string; link: string}) {
  return (
    <Link to={link} className="category-card">
      <div className="category-card__icon">{icon}</div>
      <h3 className="category-card__title">{title}</h3>
      <p>{description}</p>
    </Link>
  );
}

function FeaturedRecipe({title, description, link, category}: {title: string; description: string; link: string; category: string}) {
  return (
    <div className="recipe-card">
      <div className="recipe-card__image" style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <span style={{fontSize: '4rem'}}>🍳</span>
      </div>
      <div className="recipe-card__content">
        <span className="recipe-card__category">{category}</span>
        <h3 className="recipe-card__title">{title}</h3>
        <p>{description}</p>
        <div className="recipe-card__meta">
          <span>⏱️ 30 min</span>
          <span>🍽️ 4 servings</span>
        </div>
        <Link to={link} style={{display: 'inline-block', marginTop: '1rem', color: '#ff6b35', fontWeight: 'bold'}}>
          View Recipe →
        </Link>
      </div>
    </div>
  );
}

export default function Home(): ReactNode {
  return (
    <main>
      <HeroSection />

      <div className="container">
        <h2 style={{textAlign: 'center', marginBottom: '2rem', fontSize: '2.5rem'}}>
          Browse by Category
        </h2>

        <div className="category-grid">
          <CategoryCard
            icon="🍳"
            title="Breakfast"
            description="Start your day with delicious morning meals"
            link="/breakfast"
          />
          <CategoryCard
            icon="🍛"
            title="Lunch"
            description="Hearty lunch recipes for the whole family"
            link="/lunch"
          />
          <CategoryCard
            icon="🍖"
            title="Dinner"
            description="Flavorful dinner ideas for every taste"
            link="/dinner"
          />
          <CategoryCard
            icon="🍰"
            title="Desserts"
            description="Sweet treats and delightful desserts"
            link="/desserts"
          />
          <CategoryCard
            icon="🍿"
            title="Snacks"
            description="Quick bites and appetizers"
            link="/snacks"
          />
          <CategoryCard
            icon="🥤"
            title="Drinks"
            description="Refreshing beverages and smoothies"
            link="/drinks"
          />
        </div>

        <h2 style={{textAlign: 'center', marginTop: '4rem', marginBottom: '2rem', fontSize: '2.5rem'}}>
          Featured Recipes
        </h2>

        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem'}}>
          <FeaturedRecipe
            title="Chicken Biryani"
            description="Aromatic basmati rice layered with spiced chicken and caramelized onions"
            link="/chicken-biryani"
            category="Lunch"
          />
          <FeaturedRecipe
            title="Gulab Jamun"
            description="Soft milk-solid dumplings soaked in rose-flavored sugar syrup"
            link="/gulab-jamun"
            category="Desserts"
          />
          <FeaturedRecipe
            title="Chicken Karahi"
            description="Spicy chicken curry cooked in a wok-style karahi with tomatoes"
            link="/chicken-karahi"
            category="Dinner"
          />
        </div>

        <div style={{textAlign: 'center', marginTop: '4rem', padding: '2rem', background: '#fff', borderRadius: '12px'}}>
          <h2>Start Your Cooking Journey Today!</h2>
          <p style={{fontSize: '1.2rem', color: '#666'}}>
            Explore 50+ detailed recipes with step-by-step instructions
          </p>
        </div>
      </div>
    </main>
  );
}
