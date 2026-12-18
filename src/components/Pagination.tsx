import { Link } from 'react-router';
import { catalogPath, type CatalogState } from '../utils/catalog';

interface PaginationProps {
  current: number;
  total: number;
  state: CatalogState;
}

export default function Pagination({ current, total, state }: PaginationProps) {
  if (total <= 1) return null;

  return (
    <nav className="pagination" aria-label="Пагінація">
      {current <= 1 ? (
        <span className="pagination__disabled" aria-disabled="true" aria-label="Попередня сторінка">
          Назад
        </span>
      ) : (
        <Link to={catalogPath({ ...state, page: current - 1 })} aria-label="Попередня сторінка">
          Назад
        </Link>
      )}
      <p aria-current="page">
        Сторінка {current} з {total}
      </p>
      {current >= total ? (
        <span className="pagination__disabled" aria-disabled="true" aria-label="Наступна сторінка">
          Далі
        </span>
      ) : (
        <Link to={catalogPath({ ...state, page: current + 1 })} aria-label="Наступна сторінка">
          Далі
        </Link>
      )}
    </nav>
  );
}
