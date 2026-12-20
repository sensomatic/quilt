const gallery = document.querySelector("#gallery");
const search = document.querySelector("#search");
const searchFields = document.querySelector(".search-fields");
const keywordSuggestions = document.querySelector("#keyword-suggestions");
const count = document.querySelector("#result-count");
const empty = document.querySelector("#empty");
const dialog = document.querySelector("#square-dialog");
const dialogDetails = document.querySelector(".dialog-details");
const detailImage = document.querySelector("#detail-image");
const detailPosition = document.querySelector("#detail-position");
const detailTitle = document.querySelector("#dialog-title");
const detailDescription = document.querySelector("#detail-description");
const detailKeywords = document.querySelector("#detail-keywords");
const originalLink = document.querySelector("#original-link");
const previous = document.querySelector("#previous");
const up = document.querySelector("#up");
const down = document.querySelector("#down");
const next = document.querySelector("#next");

const rowCount = 48;
const columnCount = 34;
const squareLinkPattern = /\[([^\[\]\n]+)\]\((row-\d{2}-column-\d{2})\)/g;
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
    hasTitle: Boolean(metadata.title),
    description: metadata.description || "",
    descriptionText: (metadata.description || "").replace(squareLinkPattern, "$1"),
    keywords: metadata.keywords || []
  };
});

let visibleSquares = squares;
let currentIndex = 0;

const keywords = [...new Set(squares.flatMap((square) => square.keywords))].sort((a, b) => a.localeCompare(b));
for (const keyword of keywords) {
  const option = document.createElement("option");
  option.value = keyword;
  keywordSuggestions.append(option);
}

function renderGallery() {
  const query = search.value.trim().toLocaleLowerCase();
  const field = searchFields.querySelector("input:checked").value;
  visibleSquares = squares.filter((square) => {
    if (!query) return true;
    const values = field === "title"
      ? (square.hasTitle ? [square.title] : [])
      : field === "keywords"
        ? square.keywords
        : [square.title, square.descriptionText, square.description, square.id, `row ${square.row} column ${square.column}`, ...square.keywords];
    return values.some((value) => value.toLocaleLowerCase().includes(query));
  });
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

function getVerticalSquares() {
  return [...visibleSquares].sort((a, b) => a.column - b.column || a.row - b.row);
}

function renderDescription(description) {
  const content = document.createDocumentFragment();
  let end = 0;
  for (const match of description.matchAll(squareLinkPattern)) {
    content.append(document.createTextNode(description.slice(end, match.index)));
    const target = squares.find((square) => square.id === match[2]);
    if (target) {
      const link = document.createElement("button");
      link.type = "button";
      link.className = "square-link";
      link.textContent = match[1];
      link.addEventListener("click", () => {
        if (!visibleSquares.includes(target)) {
          search.value = "";
          renderGallery();
        }
        currentIndex = visibleSquares.indexOf(target);
        showSquare();
        dialogDetails.scrollTop = 0;
        detailPosition.focus({ preventScroll: true });
      });
      content.append(link);
    } else {
      console.error(`Unknown square in description: ${match[2]}`);
      content.append(document.createTextNode(match[0]));
    }
    end = match.index + match[0].length;
  }
  content.append(document.createTextNode(description.slice(end)));
  detailDescription.replaceChildren(content);
}

function showSquare() {
  const square = visibleSquares[currentIndex];
  const verticalSquares = getVerticalSquares();
  const verticalIndex = verticalSquares.indexOf(square);
  detailImage.src = square.image;
  detailImage.alt = `${square.title}, row ${square.row}, column ${square.column}`;
  detailPosition.textContent = `Row ${square.row} · Column ${square.column}`;
  detailTitle.textContent = square.hasTitle ? square.title : "";
  detailTitle.hidden = !square.hasTitle;
  dialog.setAttribute("aria-labelledby", square.hasTitle ? "dialog-title" : "detail-position");
  renderDescription(square.description);
  detailDescription.hidden = !square.description;
  detailKeywords.textContent = square.keywords.join(" · ");
  detailKeywords.hidden = square.keywords.length === 0;
  originalLink.href = square.image;
  previous.disabled = currentIndex === 0;
  up.disabled = verticalIndex === 0;
  down.disabled = verticalIndex === verticalSquares.length - 1;
  next.disabled = currentIndex === visibleSquares.length - 1;
}

function moveVertically(direction) {
  const verticalSquares = getVerticalSquares();
  const verticalIndex = verticalSquares.indexOf(visibleSquares[currentIndex]);
  const target = verticalSquares[verticalIndex + direction];
  if (!target) return;
  currentIndex = visibleSquares.indexOf(target);
  showSquare();
}

function updateSearchField() {
  if (searchFields.querySelector("input:checked").value === "keywords") {
    search.setAttribute("list", "keyword-suggestions");
  } else {
    search.removeAttribute("list");
  }
  renderGallery();
}

search.addEventListener("input", renderGallery);
searchFields.addEventListener("change", updateSearchField);
document.querySelector(".close").addEventListener("click", () => dialog.close());
previous.addEventListener("click", () => {
  currentIndex--;
  showSquare();
});
up.addEventListener("click", () => moveVertically(-1));
down.addEventListener("click", () => moveVertically(1));
next.addEventListener("click", () => {
  currentIndex++;
  showSquare();
});
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

updateSearchField();
