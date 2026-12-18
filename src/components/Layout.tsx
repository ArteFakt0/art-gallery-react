import { NavLink, Outlet } from 'react-router';

export default function Layout() {
  return (
    <>
      <a className="skip-link" href="#main">
        Перейти до основного змісту
      </a>

      <header className="site-header">
        <NavLink className="logo" to="/">
          Art Gallery
        </NavLink>
        <nav aria-label="Основна навігація">
          <ul className="nav-list">
            <li>
              <NavLink to="/" end>
                Головна
              </NavLink>
            </li>
            <li>
              <NavLink to="/catalog">Каталог</NavLink>
            </li>
          </ul>
        </nav>
      </header>

      <main id="main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <p>
          Дані:{' '}
          <a href="https://api.artic.edu/docs/" target="_blank" rel="noopener noreferrer">
            Art Institute of Chicago API
          </a>
        </p>
      </footer>
    </>
  );
}
