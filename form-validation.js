bookie.id = crypto.randomUUID();

bookCover;
bookTitle;
bookAuthor;
bookTopic;
bookFormat;
bookPages; /// minimum character or number amount 1

let bookCover = document.createElement("div");
bookCover.className = "bookCover";
bookCover.dataset.id = bookie.id;

let bookInfo = document.createElement("div");
bookInfo.className = "bookInfo";

let bookTitle = document.createElement("h2");
bookTitle.className = "bookTitle";

let bookAuthor = document.createElement("p");
bookAuthor.className = "bookAuthor";

let bookTopic = document.createElement("p");
bookTopic.className = "bookTopic";

let bookFormat = document.createElement("p");
bookFormat.className = "bookFormat";

let bookPages = document.createElement("p");
bookPages.className = "bookPages";

let didRead = document.createElement("p");
didRead.className = "didRead";

let readBtn = document.createElement("input");
readBtn.type = "checkbox";
readBtn.className = "readBtn";

shelf.appendChild(bookCover);
bookCover.appendChild(bookInfo);

bookTitle.textContent = bookie.title;
bookAuthor.textContent = bookie.author;
bookTopic.textContent = bookie.topic;
bookFormat.textContent = bookie.format;
bookPages.textContent = bookie.pages;

bookInfo.append(
  bookTitle,
  bookAuthor,
  bookFormat,
  bookPages,
  bookTopic,
  didRead,
);
