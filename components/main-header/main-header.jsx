import Link from 'next/link';

import classes from './main-header.module.css';
import logoImg from '@/assets/logo.png';
import Image from 'next/image';
import MainHeaderBg from '../main-header-bg/main-header-bg';
import NavLink from '../nav-link/nav-link';

export default function MainHeader() {
  return (
    <>
      <MainHeaderBg />

      <header className={classes.header}>
        <Link className={classes.logo} href="/">
          <Image src={logoImg} alt="A plate with food" priority />
          Next-level Food
        </Link>

        <nav className={classes.nav}>
          <ul>
            <li>
              <NavLink href={'/meals'}>Browse Meals</NavLink>
            </li>
            <li>
              <NavLink href={'/community'}>Foodies Community</NavLink>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}
