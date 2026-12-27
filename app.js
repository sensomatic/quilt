const gallery = document.querySelector("#gallery");
const search = document.querySelector("#search");
const searchFields = document.querySelector(".search-fields");
const keywordSuggestions = document.querySelector("#keyword-suggestions");
const count = document.querySelector("#result-count");
const empty = document.querySelector("#empty");
const mapSection = document.querySelector("#map-section");
const quiltMap = document.querySelector("#quilt-map");
const mapSizeToggle = document.querySelector("#map-size-toggle");
const dialog = document.querySelector("#square-dialog");
const dialogDetails = document.querySelector(".dialog-details");
const detailImage = document.querySelector("#detail-image");
const detailPosition = document.querySelector("#detail-position");
const detailTitle = document.querySelector("#dialog-title");
const detailDescription = document.querySelector("#detail-description");
const detailKeywords = document.querySelector("#detail-keywords");
const originalLink = document.querySelector("#original-link");
const back = document.querySelector("#back");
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

const verticalSquares = [...squares].sort((a, b) => a.column - b.column || a.row - b.row);
let currentIndex = 0;
const squareHistory = [];
let focusedMapIndex = 0;

const resultColors = [];
// Permute a 16-level RGB palette and exclude colors too close to gray.
for (let index = 0; index < 4096 && resultColors.length < squares.length; index++) {
  const value = ((index + 1) * 2377) % 4096;
  const red = 32 + Math.floor(value / 256) * 12;
  const green = 32 + Math.floor(value / 16) % 16 * 12;
  const blue = 32 + value % 16 * 12;
  if (Math.max(red, green, blue) - Math.min(red, green, blue) >= 72) {
    resultColors.push(`rgb(${red}, ${green}, ${blue})`);
  }
}
if (resultColors.length < squares.length) throw new Error("Not enough distinct search result colors");

const mapDots = squares.map((square, index) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = "map-dot";
  dot.tabIndex = index === 0 ? 0 : -1;
  dot.addEventListener("click", () => {
    setMapFocus(index);
    openSquare(square);
  });
  return dot;
});
quiltMap.append(...mapDots);

mapSizeToggle.addEventListener("click", () => {
  const enlarged = quiltMap.classList.toggle("enlarged");
  mapSizeToggle.setAttribute("aria-pressed", String(enlarged));
  mapSizeToggle.textContent = enlarged ? "Shrink map" : "Enlarge map";
});

function setMapFocus(index) {
  mapDots[focusedMapIndex].tabIndex = -1;
  focusedMapIndex = index;
  mapDots[index].tabIndex = 0;
}

quiltMap.addEventListener("keydown", (event) => {
  let target = focusedMapIndex;
  if (event.key === "ArrowLeft" && target % columnCount > 0) target--;
  else if (event.key === "ArrowRight" && target % columnCount < columnCount - 1) target++;
  else if (event.key === "ArrowUp" && target >= columnCount) target -= columnCount;
  else if (event.key === "ArrowDown" && target < squares.length - columnCount) target += columnCount;
  else return;
  event.preventDefault();
  setMapFocus(target);
  mapDots[target].focus();
});

const keywords = [...new Set(squares.flatMap((square) => square.keywords))].sort((a, b) => a.localeCompare(b));
const eraFilter = document.querySelector("#era-filter");
for (const keyword of keywords) {
  const option = document.createElement("option");
  option.value = keyword;
  keywordSuggestions.append(option);
  const filterOption = document.createElement("option");
  filterOption.value = keyword;
  filterOption.textContent = keyword;
  eraFilter.append(filterOption);
}

const listedSquares = squares.filter((square) => Object.hasOwn(squareMetadata, square.id));
const listColors = new Map(listedSquares.map((square, index) => [square, resultColors[index]]));
const listBody = document.querySelector("#squares-list-body");
const squaresMap = document.querySelector("#squares-map");
const listHeaders = document.querySelectorAll("[data-sort]");
const squaresPreview = document.querySelector("#squares-preview");
const squaresPreviewImage = document.querySelector("#squares-preview-image");
const squaresPreviewTitle = document.querySelector("#squares-preview-title");
let previewSquare = null;
let previewAnchor = null;
let previewTrigger = null;
let previewPosition = null;
let sortField = "position";
let sortDirection = -1;

function positionSquaresPreview() {
  if (!previewAnchor) return;
  const anchor = previewAnchor.getBoundingClientRect();
  const mapViewport = squaresMap.parentElement.getBoundingClientRect();
  const visible = anchor.bottom > Math.max(0, mapViewport.top) && anchor.top < Math.min(window.innerHeight, mapViewport.bottom)
    && anchor.right > Math.max(0, mapViewport.left) && anchor.left < Math.min(window.innerWidth, mapViewport.right);
  squaresPreview.style.visibility = visible ? "visible" : "hidden";
  if (!visible) return;
  const width = squaresPreview.offsetWidth;
  const height = squaresPreview.offsetHeight;
  const center = anchor.left + anchor.width / 2;
  const left = Math.max(8, Math.min(center - width / 2, window.innerWidth - width - 8));
  const below = anchor.top < height + 12;
  squaresPreview.classList.toggle("below", below);
  squaresPreview.style.left = `${left}px`;
  squaresPreview.style.top = `${below ? anchor.bottom + 8 : anchor.top - height - 8}px`;
  squaresPreview.style.setProperty("--pointer-offset", `${Math.max(8, Math.min(width - 8, center - left))}px`);
}

function closeSquaresPreview(restoreFocus = false) {
  if (!previewAnchor) return;
  previewAnchor.setAttribute("aria-expanded", "false");
  previewPosition.setAttribute("aria-expanded", "false");
  squaresPreview.hidden = true;
  if (restoreFocus && previewTrigger.isConnected) previewTrigger.focus();
  previewSquare = previewAnchor = previewTrigger = previewPosition = null;
}

function showSquaresPreview(square, anchor, position, trigger) {
  closeSquaresPreview();
  previewSquare = square;
  previewAnchor = anchor;
  previewPosition = position;
  previewTrigger = trigger;
  anchor.setAttribute("aria-expanded", "true");
  position.setAttribute("aria-expanded", "true");
  squaresPreviewImage.src = square.image;
  squaresPreviewTitle.textContent = square.title;
  squaresPreview.hidden = false;
  anchor.scrollIntoView({ block: "center", inline: "center" });
  positionSquaresPreview();
  squaresPreview.focus({ preventScroll: true });
}

squaresPreview.addEventListener("click", () => openSquare(previewSquare));
document.addEventListener("pointerdown", (event) => {
  if (previewAnchor && !squaresPreview.contains(event.target) && event.target !== previewAnchor && event.target !== previewPosition) {
    closeSquaresPreview();
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && previewAnchor && !dialog.open) {
    event.preventDefault();
    closeSquaresPreview(true);
  }
});
document.addEventListener("scroll", positionSquaresPreview, true);
window.addEventListener("resize", positionSquaresPreview);

function squarePosition(square) {
  return `${String(square.row).padStart(2, "0")}.${String(square.column).padStart(2, "0")}`;
}

function contrastingTextColor(color) {
  const channels = color.match(/\d+/g).map((value) => {
    const channel = Number(value) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  return luminance > 0.179 ? "#000" : "#fff";
}

function renderSquaresList() {
  closeSquaresPreview();
  const visibleSquares = listedSquares.filter((square) => !eraFilter.value || square.keywords.includes(eraFilter.value));
  visibleSquares.sort((a, b) => {
    const comparison = sortField === "position"
      ? a.row + a.column - b.row - b.column || a.row - b.row || a.column - b.column
      : (sortField === "keywords" ? a.keywords.join(", ") : sortField === "description" ? a.descriptionText : a.hasTitle ? a.title : "")
        .localeCompare(sortField === "keywords" ? b.keywords.join(", ") : sortField === "description" ? b.descriptionText : b.hasTitle ? b.title : "");
    return sortDirection * comparison;
  });
  listBody.replaceChildren();
  squaresMap.replaceChildren();
  for (const square of visibleSquares) {
    const color = listColors.get(square);
    const row = document.createElement("tr");
    for (const value of [square.hasTitle ? square.title : "", square.descriptionText, square.keywords.join(", ")]) {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.append(cell);
    }
    const positionCell = document.createElement("td");
    positionCell.className = "position-cell";
    positionCell.style.setProperty("--position-color", color);
    positionCell.style.setProperty("--position-text-color", contrastingTextColor(color));
    const position = document.createElement("button");
    position.type = "button";
    position.className = "square-link";
    position.textContent = squarePosition(square);
    position.setAttribute("aria-controls", "squares-preview");
    position.setAttribute("aria-expanded", "false");
    positionCell.append(position);
    row.append(positionCell);
    listBody.append(row);

    const reference = document.createElement("button");
    reference.type = "button";
    reference.className = "map-dot map-reference";
    reference.style.gridRow = square.row;
    reference.style.gridColumn = square.column;
    reference.style.setProperty("--dot-color", color);
    reference.setAttribute("aria-label", `${square.title}, row ${square.row}, column ${square.column}`);
    reference.setAttribute("aria-controls", "squares-preview");
    reference.setAttribute("aria-expanded", "false");
    position.addEventListener("click", () => showSquaresPreview(square, reference, position, position));
    reference.addEventListener("click", () => showSquaresPreview(square, reference, position, reference));
    squaresMap.append(reference);
  }
}

for (const header of listHeaders) {
  header.querySelector("button").addEventListener("click", () => {
    sortDirection = sortField === header.dataset.sort ? -sortDirection : 1;
    sortField = header.dataset.sort;
    for (const item of listHeaders) item.removeAttribute("aria-sort");
    header.setAttribute("aria-sort", sortDirection === 1 ? "ascending" : "descending");
    renderSquaresList();
  });
}
eraFilter.addEventListener("change", renderSquaresList);
document.querySelector("#squares-map-size-toggle").addEventListener("click", (event) => {
  const enlarged = squaresMap.classList.toggle("enlarged");
  event.currentTarget.setAttribute("aria-pressed", String(enlarged));
  event.currentTarget.textContent = enlarged ? "Shrink map" : "Enlarge map";
  positionSquaresPreview();
});
renderSquaresList();

function renderGallery() {
  const query = search.value.trim().toLocaleLowerCase();
  const field = searchFields.querySelector("input:checked").value;
  const visibleSquares = squares.filter((square) => {
    if (!query) return true;
    const values = field === "title"
      ? (square.hasTitle ? [square.title] : [])
      : field === "keywords"
        ? square.keywords
        : [square.title, square.descriptionText, square.description, square.id, `row ${square.row} column ${square.column}`];
    return values.some((value) => value.toLocaleLowerCase().includes(query));
  });
  gallery.classList.toggle("filtered", Boolean(query));
  gallery.replaceChildren();
  const colors = new Map(visibleSquares.map((square, index) => [square, resultColors[index]]));

  for (const square of visibleSquares) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "square";
    if (query) button.style.setProperty("--result-color", colors.get(square));
    button.setAttribute("aria-label", `${square.title}, row ${square.row}, column ${square.column}`);
    const image = document.createElement("img");
    image.src = square.image;
    image.alt = "";
    image.loading = "lazy";
    image.width = 230;
    image.height = 270;
    button.append(image);
    button.addEventListener("click", () => openSquare(square));
    gallery.append(button);
  }
  count.textContent = query
    ? `${visibleSquares.length} ${visibleSquares.length === 1 ? "square" : "squares"} found`
    : `${squares.length} squares · ${rowCount} rows × ${columnCount} columns`;
  empty.hidden = visibleSquares.length !== 0;
  mapSection.hidden = !query;
  if (query) {
    for (let index = 0; index < squares.length; index++) {
      const square = squares[index];
      const color = colors.get(square);
      const dot = mapDots[index];
      if (color) dot.style.setProperty("--dot-color", color);
      else dot.style.removeProperty("--dot-color");
      dot.setAttribute("aria-label", `${square.title}, row ${square.row}, column ${square.column}${color ? ", search result" : ""}`);
    }
    setMapFocus(visibleSquares.length ? squares.indexOf(visibleSquares[0]) : 0);
  }
}

function openSquare(square) {
  squareHistory.length = 0;
  currentIndex = squares.indexOf(square);
  showSquare();
  dialog.showModal();
}

function navigateToSquare(index, fromLink = false) {
  if (index === currentIndex) return;
  if (fromLink || squareHistory.length) squareHistory.push(currentIndex);
  currentIndex = index;
  showSquare();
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
        navigateToSquare(squares.indexOf(target), true);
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
  const square = squares[currentIndex];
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
  back.disabled = squareHistory.length === 0;
  previous.disabled = currentIndex === 0;
  up.disabled = verticalIndex === 0;
  down.disabled = verticalIndex === verticalSquares.length - 1;
  next.disabled = currentIndex === squares.length - 1;
}

function moveVertically(direction) {
  const verticalIndex = verticalSquares.indexOf(squares[currentIndex]);
  const target = verticalSquares[verticalIndex + direction];
  if (!target) return;
  navigateToSquare(squares.indexOf(target));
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
back.addEventListener("click", () => {
  if (!squareHistory.length) return;
  currentIndex = squareHistory.pop();
  showSquare();
  dialogDetails.scrollTop = 0;
  if (back.disabled) detailPosition.focus({ preventScroll: true });
});
previous.addEventListener("click", () => {
  navigateToSquare(currentIndex - 1);
});
up.addEventListener("click", () => moveVertically(-1));
down.addEventListener("click", () => moveVertically(1));
next.addEventListener("click", () => {
  navigateToSquare(currentIndex + 1);
});
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

updateSearchField();
