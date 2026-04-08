interface BookCardProps {
  title: string;
  authors: string[];
  coverImage?: Blob | null;
}

export function BookCard({ title, authors, coverImage }: BookCardProps) {
  const imageUrl = coverImage ? URL.createObjectURL(coverImage) : null;

  return (
    <div className="book-card">
      {imageUrl ? (
        <img 
          src={imageUrl} 
          alt={title}
          className="book-cover"
        />
      ) : (
        <div className="book-cover-placeholder">📖</div>
      )}
      <h2 className="book-title">{title}</h2>
      <p className="book-authors">{authors.join(', ')}</p>
    </div>
  );
}