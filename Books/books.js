// Add future books to this array. Stock must be enforced by your checkout provider.
const books = [{
  title: 'The Hairless Bear',
  author: 'Paul White',
  isbn: '9781065570202',
  price: 6.99,
  format: 'Paperback',
  image: 'images/hairless-bear.jpg',
  description: 'There once was a bear who had no hair! Join Bear on a silly rhyming adventure as he searches for a solution to his rather unusual problem.',
  status: 'available', // available, sold-out, coming-soon
  checkoutUrl: 'https://square.link/u/AOZuU69F' // Paste your hosted checkout URL here when ready.
}];
const money = new Intl.NumberFormat('en-GB', {style:'currency',currency:'GBP'});
const list = document.getElementById('book-list');
function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}
for (const book of books) {
  const card = element('article', '', 'book');
  const cover = element('img', '', 'cover');
  cover.src = book.image; cover.alt = `${book.title} front cover`;
  const details = element('div');
  details.append(element('span', book.format, 'eyebrow'), element('h3', book.title), element('p', `By ${book.author}`), element('p', book.description), element('div', money.format(book.price), 'price'), element('p', 'Delivery charged separately. ISBN: '+book.isbn, 'meta'));
  let url; try { url = new URL(book.checkoutUrl); } catch {}
  if (book.status === 'available' && url?.protocol === 'https:') {
    const buy = element('a', 'Buy now', 'button'); buy.href = url.href; details.append(buy);
  } else {
    const button = element('button', book.status === 'sold-out' ? 'Sold out' : 'Coming soon', 'button'); button.disabled = true; details.append(button);
    details.append(element('p', book.status === 'sold-out' ? 'More copies may be available later.' : 'Online ordering is not open yet.', 'status'));
  }
  card.append(cover, details); list.append(card);
}
