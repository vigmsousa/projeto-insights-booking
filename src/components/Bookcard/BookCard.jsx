export default function BookCard({ book, onClick }) {
  return (
    <div className="cardBook">
      <button disabled = {book.is_available ? false : true} className="modalBtn" onClick={onClick}>
        <img src={book.image_url} alt={book.nome} />
      </button>
      {book.is_available == true ? <div className="available">Disponível</div> : <div className="unavailable">Indisponível</div>}
    </div>
  );
}
