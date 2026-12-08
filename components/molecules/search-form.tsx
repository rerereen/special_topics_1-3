"use client";

import { useId, useState, type FormEvent } from "react";
import { Button } from "@/components/atoms/button";
import { Icon } from "@/components/atoms/icon";

type SearchFormProps = {
  onSearch: (query: string) => void;
};

export function SearchForm({ onSearch }: SearchFormProps) {
  const [query, setQuery] = useState("");
  const searchId = useId();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch(query.trim());
  }

  return (
    <form className="search-form" onSubmit={handleSubmit} role="search">
      <label className="visually-hidden" htmlFor={searchId}>
        Search destinations
      </label>
      <span className="search-form__icon">
        <Icon name="search" />
      </span>
      <input
        autoComplete="off"
        id={searchId}
        name="q"
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search a place or town"
        type="search"
        value={query}
      />
      <Button type="submit">Search</Button>
    </form>
  );
}
