import React from "react";

interface Props {
    query: string;
    setQuery: (q: string) => void;
}

export default function SearchBar({ query, setQuery }: Props) {
    return (
        <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search…"
            className="border p-2 rounded w-full"
        />
    );
}
