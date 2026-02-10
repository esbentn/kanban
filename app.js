const boardEl = document.getElementById("board");
const lastUpdatedEl = document.getElementById("last-updated");
const refreshBtn = document.getElementById("refresh");

refreshBtn.addEventListener("click", loadBoard);

async function loadBoard() {
  boardEl.setAttribute("aria-busy", "true");
  boardEl.innerHTML = "<p class=\"loading\">Fetching board…</p>";

  try {
    const response = await fetch("tasks.json?" + Date.now());
    if (!response.ok) throw new Error(`Failed to load board data (${response.status})`);
    const data = await response.json();
    renderBoard(data);
  } catch (error) {
    boardEl.innerHTML = `<p class="error">${error.message}</p>`;
  } finally {
    boardEl.removeAttribute("aria-busy");
  }
}

function renderBoard(data) {
  boardEl.innerHTML = "";
  const columnTemplate = document.getElementById("column-template").content;
  const cardTemplate = document.getElementById("card-template").content;

  data.columns.forEach((column) => {
    const columnNode = columnTemplate.cloneNode(true);
    columnNode.querySelector("h2").textContent = column.title;
    columnNode.querySelector(".count").textContent = column.cards.length;

    const cardsWrapper = columnNode.querySelector(".cards");
    if (column.cards.length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty";
      empty.textContent = "Nothing here yet.";
      cardsWrapper.appendChild(empty);
    } else {
      column.cards.forEach((card) => {
        const cardNode = cardTemplate.cloneNode(true);
        cardNode.querySelector("h3").textContent = card.title;
        cardNode.querySelector(".priority").textContent = card.priority ?? "";
        cardNode.querySelector(".details").textContent = card.details ?? "";
        cardNode.querySelector(".owner").textContent = card.owner ? `Owner: ${card.owner}` : "";
        cardNode.querySelector(".timestamp").textContent = card.updated ? new Date(card.updated).toLocaleString() : "";

        const tagsWrapper = cardNode.querySelector(".tags");
        if (Array.isArray(card.tags) && card.tags.length) {
          card.tags.forEach((tag) => {
            const tagEl = document.createElement("span");
            tagEl.textContent = tag;
            tagsWrapper.appendChild(tagEl);
          });
        }
        cardsWrapper.appendChild(cardNode);
      });
    }

    boardEl.appendChild(columnNode);
  });

  if (data.updatedAt) {
    const d = new Date(data.updatedAt);
    lastUpdatedEl.textContent = `Updated ${d.toLocaleString()}`;
  } else {
    lastUpdatedEl.textContent = "Updated just now";
  }
}

loadBoard();
