$(function () {
  const $form = $("#movie-form");
  const $title = $("#movie-title");
  const $rating = $("#movie-rating");
  const $list = $("#movie-list");
  const $error = $("#error");

  // Track sort directions (toggle)
  let titleAsc = true;
  let ratingAsc = true;

  function showError(msg) {
    $error.text(msg);
  }

  function clearError() {
    $error.text("");
  }

  function isValidTitle(t) {
    return t.length >= 2;
  }

  function isValidRating(r) {
    return Number.isFinite(r) && r >= 0 && r <= 10;
  }

  // Add movie
  $form.on("submit", function (evt) {
    evt.preventDefault();
    clearError();

    const t = $title.val().trim();
    const r = Number($rating.val());

    if (!isValidTitle(t)) {
      showError("Title must be at least 2 characters.");
      return;
    }

    if (!isValidRating(r)) {
      showError("Rating must be a number between 0 and 10.");
      return;
    }

    // Store normalized values for sorting
    const $li = $(`
      <li class="list-group-item d-flex justify-content-between align-items-center"
          data-title="${t.toLowerCase()}"
          data-rating="${r}">
        <span><strong>${t}</strong> — Rating: ${r}</span>
        <button class="btn btn-sm btn-danger remove-movie" type="button">Remove</button>
      </li>
    `);

    $list.append($li);

    $title.val("");
    $rating.val("");
  });

  // Remove movie (event delegation)
  $list.on("click", ".remove-movie", function () {
    $(this).closest("li").remove();
  });

  // Helper: sort + re-render
  function sortList(compareFn) {
    const items = $list.children("li").get();
    items.sort(compareFn);
    $list.empty().append(items);
  }

  // Sort by Title (toggle A->Z / Z->A)
  $("#sort-title").on("click", function () {
    sortList((a, b) => {
      const ta = $(a).data("title");
      const tb = $(b).data("title");
      if (ta === tb) return 0;
      return titleAsc ? (ta > tb ? 1 : -1) : (ta > tb ? -1 : 1);
    });

    titleAsc = !titleAsc;
    $(this).text(titleAsc ? "Sort by Title (A→Z)" : "Sort by Title (Z→A)");
  });

  // Sort by Rating (toggle Low->High / High->Low)
  $("#sort-rating").on("click", function () {
    sortList((a, b) => {
      const ra = Number($(a).data("rating"));
      const rb = Number($(b).data("rating"));
      return ratingAsc ? ra - rb : rb - ra;
    });

    ratingAsc = !ratingAsc;
    $(this).text(
      ratingAsc ? "Sort by Rating (Low→High)" : "Sort by Rating (High→Low)"
    );
  });
});
