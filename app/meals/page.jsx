import Link from 'next/link';
import { Suspense } from 'react';

import classes from './page.module.css';
import MealsGrid from '@/components/meals/meal-grid';
import { getMeals } from '@/lib/meals';
import MealsLoadingPage from './loading-out';

export const metadata = {
  title: 'All meals',
  description: 'Browse delicious meals',
};

async function Meals() {
  const meals = await getMeals();
  return <MealsGrid meals={meals} />;
}

export default function MealsPage() {
  return (
    <>
      <header className={classes.header}>
        <h1>
          Delicious meals, created{' '}
          <span className={classes.highlight}>by you</span>
          <p>Choose your favorite recipe and cook yourself!</p>
          <p className={classes.cta}>
            <Link href={'/meals/share'}>Share Your Favorite Recipe</Link>
          </p>
        </h1>
      </header>
      <main className={classes.main}>
        <Suspense fallback={<MealsLoadingPage />}>
          <Meals />
        </Suspense>
      </main>
    </>
  );
}
