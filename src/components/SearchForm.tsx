import { useState, type FormEvent } from 'react';

interface SearchFormProps {
  initialQuery?: string;
  onSearch: (query: string) => void;
}

export default function SearchForm({ initialQuery = '', onSearch }: SearchFormProps) {
  const [value, setValue] = useState(initialQuery);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch(value.trim());
  }

  return (
    <form className="search-form" role="search" onSubmit={handleSubmit}>
      <label htmlFor="search-input">
        Пошук творів
        <input
          id="search-input"
          name="q"
          type="search"
          placeholder="Наприклад: Monet"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
      </label>
      <button type="submit">Шукати</button>
    </form>
  );
}
