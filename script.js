document.addEventListener("DOMContentLoaded", () => {
  const rollBtn = document.getElementById("rollBtn");
  const topListBtn = document.getElementById("topListBtn");
  const topListModal = document.getElementById("topListModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalBackdrop = document.getElementById("modalBackdrop");

  const resultCountry = document.getElementById("resultCountry");
  const resultPercent = document.getElementById("resultPercent");
  const resultBirths = document.getElementById("resultBirths");
  const resultDescription = document.getElementById("resultDescription");
  const topCountryList = document.getElementById("topCountryList");
  const statusText = document.getElementById("statusText");
  const totalCountryCount = document.getElementById("totalCountryCount");
  const totalBirthsCount = document.getElementById("totalBirthsCount");

  const totalBirths = countries.reduce((sum, country) => sum + country.births, 0);
  const rankedCountries = [...countries].sort((a, b) => b.births - a.births);
  const top50Countries = rankedCountries.slice(0, 50);

  function getFlagUrl(iso2) {
    return `https://flagcdn.com/w160/${iso2.toLowerCase()}.png`;
    }

  
  function formatNumber(value) {
    return new Intl.NumberFormat("ko-KR").format(value);
  }

  function formatPercent(value) {
    if (value >= 1) return `${value.toFixed(2)}%`;
    if (value >= 0.1) return `${value.toFixed(3)}%`;
    return `${value.toFixed(4)}%`;
  }

  function weightedRandom(list) {
    let random = Math.random() * totalBirths;

    for (const country of list) {
      random -= country.births;
      if (random <= 0) return country;
    }

    return list[list.length - 1];
  }

  function renderInitialState() {
    if (resultCountry) resultCountry.textContent = "Roll 버튼을 눌러 출생 국가를 뽑아보세요";
    if (resultPercent) resultPercent.textContent = "-";
    if (resultBirths) resultBirths.textContent = "-";
    if (resultDescription) {
      resultDescription.textContent = "2025년 기준 국가별 출생 인원수 비중으로 랜덤 추첨합니다.";
    }
    if (statusText) statusText.textContent = "준비 완료";
    if (totalCountryCount) totalCountryCount.textContent = `${countries.length}개`;
    if (totalBirthsCount) totalBirthsCount.textContent = `${formatNumber(totalBirths)}명`;
  }

  function renderResult(country) {
    const probability = (country.births / totalBirths) * 100;

    if (resultCountry) resultCountry.textContent = country.name;
    if (resultPercent) resultPercent.textContent = formatPercent(probability);
    if (resultBirths) resultBirths.textContent = `${formatNumber(country.births)}명`;
    if (resultDescription) {
      resultDescription.textContent =
        `당신은 ${formatPercent(probability)}의 확률을 뚫고 ${country.name}에서 태어났습니다.`;

    const flagImg = document.getElementById("resultFlag");
    if (flagImg && country.iso2) { flagImg.src = getFlagUrl(country.iso2); }
    }
  }

  function renderTop50() {
    if (!topCountryList) return;

    topCountryList.innerHTML = top50Countries
      .map((country, index) => {
        const probability = (country.births / totalBirths) * 100;

        return `
          <li class="top-country-item">
            <div class="top-country-rank">#${index + 1}</div>
            <div class="top-country-main">
              <div class="top-country-name">${country.name}</div>
              <div class="top-country-meta">출생 인원수 ${formatNumber(country.births)}명</div>
            </div>
            <div class="top-country-share">${formatPercent(probability)}</div>
          </li>
        `;
      })
      .join("");
  }

  function openModal() {
    if (!topListModal) return;
    topListModal.classList.add("show");
    document.body.classList.add("modal-open");
  }

  function closeModal() {
    if (!topListModal) return;
    topListModal.classList.remove("show");
    document.body.classList.remove("modal-open");
  }

  function handleRoll() {
    if (statusText) statusText.textContent = "추첨 중...";

    setTimeout(() => {
      const picked = weightedRandom(countries);
      renderResult(picked);
      if (statusText) statusText.textContent = "추첨 완료";
    }, 350);
  }

  if (rollBtn) {
    rollBtn.addEventListener("click", handleRoll);
  } else {
    console.error("rollBtn 요소를 찾지 못했습니다.");
  }

  if (topListBtn) {
    topListBtn.addEventListener("click", openModal);
  } else {
    console.error("topListBtn 요소를 찾지 못했습니다.");
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", closeModal);
  }

  if (topListModal) {
    topListModal.addEventListener("click", (e) => {
      if (e.target === topListModal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  renderInitialState();
  renderTop50();
});