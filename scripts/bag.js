let bagItemsObjects;
onLoad();
function onLoad() {
  loadBagItemsObjects();
  displayItemsOnBagPage();
  displayBagSummary();
}
function loadBagItemsObjects() {

  bagItemsObjects = bagItems.map((itemId) => {
    for (let i = 0; i < items.length; i++) {
      if (itemId == items[i].id) {
        return items[i];
      }
    }
  });
  console.log(bagItemsObjects);
}
function removeFromBag(itemId){
    bagItems=bagItems.filter((bagItemId)=>bagItemId!==itemId);
    localStorage.setItem("bagItems", JSON.stringify(bagItems));
    loadBagItemsObjects();
    displayItemsOnBagPage();
    displayBagSummary();
    displayBagIcon();
}
function displayItemsOnBagPage() {
  let bagCompleteContainer = document.querySelector(".bag-items-container");
  let bagHTML = "";
  bagItemsObjects.forEach((item) => {
    bagHTML += `<div class="bag-item-container">
            <div class="item-left-part">
              <img class="bag-item-img" src="../${item.image}" />
            </div>
            <div class="item-right-part">
              <div class="company">${item.company}</div>
              <div class="item-name">
                ${item.item_name}
              </div>
              <div class="price-container">
                <span class="current-price">${item.current_price}</span>
                <span class="original-price">${item.original_price}</span>
                <span class="discount-percentage">(${item.discount_percentage} OFF)</span>
              </div>
              <div class="return-period">
                <span class="return-period-days">${item.return_period} days</span> return available
              </div>
              <div class="delivery-details">
                Delivery by
                <span class="delivery-details-days">${item.delivery_date}</span>
              </div>
            </div>

            <div class="remove-from-cart" onclick="removeFromBag(${item.id})">X</div>
          </div>`;
  });
  bagCompleteContainer.innerHTML = bagHTML;
}
function displayBagSummary() {
  let bagSummaryElement = document.querySelector(".bag-summary");
  let bagSummaryHTML = "";
  let totalMRP = 0;
  let totalDiscount = 0;
  let convenienceFee = 99;
  bagItemsObjects.forEach((item) => {
    totalMRP += item.original_price;

    totalDiscount += (item.discount_percentage / 100) * item.original_price;

    let totalAmount = totalMRP - totalDiscount + convenienceFee;
    bagSummaryHTML = `<div class="bag-details-container">
            <div class="price-header">PRICE DETAILS (${bagItemsObjects.length} Items)</div>
            <div class="price-item">
              <span class="price-item-tag">Total MRP</span>
              <span class="price-item-value">Rs${totalMRP}</span>
            </div>
            <div class="price-item">
              <span class="price-item-tag">Discount on MRP</span>
              <span class="price-item-value priceDetail-base-discount"
                >-Rs${totalDiscount}</span
              >
            </div>
            <div class="price-item">
              <span class="price-item-tag">Convenience Fee</span>
              <span class="price-item-value">Rs ${convenienceFee}</span>
            </div>
            <hr />
            <div class="price-footer">
              <span class="price-item-tag">Total Amount</span>
              <span class="price-item-value">Rs ${totalAmount}</span>
            </div>
          </div>
          <button class="btn-place-order">
            <div class="css-xjhrni">PLACE ORDER</div>
          </button>
`;
  });
  bagSummaryElement.innerHTML = bagSummaryHTML;
}
