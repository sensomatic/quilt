const gallery = document.querySelector("#gallery");
const search = document.querySelector("#search");
const count = document.querySelector("#result-count");
const empty = document.querySelector("#empty");
const dialog = document.querySelector("#square-dialog");
const detailImage = document.querySelector("#detail-image");
const detailPosition = document.querySelector("#detail-position");
const detailTitle = document.querySelector("#dialog-title");
const detailDescription = document.querySelector("#detail-description");
const originalLink = document.querySelector("#original-link");
const previous = document.querySelector("#previous");
const next = document.querySelector("#next");

const rowCount = 18;
const columnCount = 34;
const squares = Array.from({ length: rowCount * columnCount }, (_, index) => {
  const row = Math.floor(index / columnCount) + 1;
  const column = index % columnCount + 1;
  const id = `row-${String(row).padStart(2, "0")}-column-${String(column).padStart(2, "0")}`;
  const metadata = squareMetadata[id] || {};
  return {
    id,
    row,
    column,
    image: `squares/${id}.jpg`,
    title: metadata.title || `Square ${row}.${column}`,
    description: metadata.description || "",
    keywords: metadata.keywords || []
  };
});

let visibleSquares = squares;
let currentIndex = 0;

function renderGallery() {
  const query = search.value.trim().toLocaleLowerCase();
  visibleSquares = squares.filter((square) =>
    [square.title, square.description, square.id, `row ${square.row} column ${square.column}`, ...square.keywords]
      .some((value) => value.toLocaleLowerCase().includes(query))
  );
  gallery.classList.toggle("filtered", Boolean(query));
  gallery.replaceChildren();

  for (const square of visibleSquares) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "square";
    button.setAttribute("aria-label", `${square.title}, row ${square.row}, column ${square.column}`);
    const image = document.createElement("img");
    image.src = square.image;
    image.alt = "";
    image.loading = "lazy";
    image.width = 230;
    image.height = 270;
    button.append(image);
    button.addEventListener("click", () => {
      currentIndex = visibleSquares.indexOf(square);
      showSquare();
      dialog.showModal();
    });
    gallery.append(button);
  }
  count.textContent = query
    ? `${visibleSquares.length} ${visibleSquares.length === 1 ? "square" : "squares"} found`
    : `${squares.length} squares · ${rowCount} rows × ${columnCount} columns`;
  empty.hidden = visibleSquares.length !== 0;
}

function showSquare() {
  const square = visibleSquares[currentIndex];
  detailImage.src = square.image;
  detailImage.alt = `${square.title}, row ${square.row}, column ${square.column}`;
  detailPosition.textContent = `Row ${square.row} · Column ${square.column}`;
  detailTitle.textContent = square.title;
  detailDescription.textContent = square.description || "This square's story has yet to be added.";
  originalLink.href = square.image;
  previous.disabled = currentIndex === 0;
  next.disabled = currentIndex === visibleSquares.length - 1;
}

search.addEventListener("input", renderGallery);
document.querySelector(".close").addEventListener("click", () => dialog.close());
previous.addEventListener("click", () => {
  currentIndex--;
  showSquare();
});
next.addEventListener("click", () => {
  currentIndex++;
  showSquare();
});
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

renderGallery();
