import { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import Button from "./Button";

const CardList = ({ products, search }) => {
  const perPage = 8;
  const [page, setPage] = useState(1);

  // Filtering logic
  const filtered = products.filter((item) => {
    const nameMatch = item.name.toLowerCase().includes(search.toLowerCase());
    const tagMatch = item.tags.some((t) =>
      t.toLowerCase().includes(search.toLowerCase())
    );
    return nameMatch || tagMatch;
  });

  // Reset to first page when search changes
  useEffect(() => {
    setPage(1);
  }, [search]);

  const start = (page - 1) * perPage;
  const end = start + perPage;
  const paginated = filtered.slice(start, end);

  const totalPages = Math.ceil(filtered.length / perPage);

  return (
    <div className="pa4">
      <div className="flex flex-wrap">
        {paginated.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}

        {filtered.length === 0 && (
          <p className="dark-gray mt3 f4">No matching products found.</p>
        )}
      </div>

      {/* Pagination controls */}
      <div className="mt4 flex justify-center items-center">
        <Button
          label="Prev"
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
        />
        <span className="mh3">{page} / {totalPages || 1}</span>
        <Button
          label="Next"
          onClick={() => setPage(page + 1)}
          disabled={page === totalPages || totalPages === 0}
        />
      </div>
    </div>
  );
};

export default CardList;
