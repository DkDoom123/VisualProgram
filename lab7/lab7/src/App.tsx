import { useState, useEffect } from 'react';
import { BookCard } from './components/BookCard';
import './App.css';

interface Book {
  id: number;
  title: string;
  isbn: string;
  pageCount: number;
  authors: string[];
  coverImage?: Blob | null;
}

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCoverImage = async (isbn: string): Promise<Blob | null> => {
  if (!isbn) return null;
  try {
    const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=isbn:${isbn}`);
    if (!response.ok) return null;
    const data = await response.json();
    const thumbnailUrl = data.items?.[0]?.volumeInfo?.imageLinks?.thumbnail;
    if (!thumbnailUrl) return null;
    const imgRes = await fetch(thumbnailUrl);
    return await imgRes.blob();
  } catch {
    return null;
  }
};

  useEffect(() => {
  const loadBooks = async () => {
    const localBooks: Book[] = [
      {"id":1,"title":"Unlocking Android","isbn":"1933988673","pageCount":416,"authors":["W. Frank Ableson","Charlie Collins","Robi Sen"]},
      {"id":2,"title":"Android in Action, Second Edition","isbn":"1935182722","pageCount":592,"authors":["W. Frank Ableson","Robi Sen"]},
      {"id":3,"title":"Specification by Example","isbn":"1617290084","pageCount":0,"authors":["Gojko Adzic"]},
      {"id":4,"title":"Flex 3 in Action","isbn":"1933988746","pageCount":576,"authors":["Tariq Ahmed with Jon Hirschi","Faisal Abid"]},
      {"id":5,"title":"Flex 4 in Action","isbn":"1935182420","pageCount":600,"authors":["Tariq Ahmed","Dan Orlando","John C. Bland II","Joel Hooks"]},
      {"id":6,"title":"Collective Intelligence in Action","isbn":"1933988312","pageCount":425,"authors":["Satnam Alag"]}
    ];

    const booksWithCovers = await Promise.all(
      localBooks.map(async (book, idx) => {
        await new Promise(r => setTimeout(r, idx * 200));
        const coverImage = await fetchCoverImage(book.isbn);
        return { ...book, coverImage };
      })
    );

    setBooks(booksWithCovers);
    setLoading(false);
  };

  loadBooks();
}, []);

  if (loading) return <div className="loading">Загрузка книг...</div>;

  return (
    <div className="app">
      <h1>Библиотека книг</h1>
      <div className="books-grid">
        {books.map(book => (
          <BookCard
            key={book.id}
            title={book.title}
            authors={book.authors}
            coverImage={book.coverImage}
          />
        ))}
      </div>
    </div>
  );
}

export default App;