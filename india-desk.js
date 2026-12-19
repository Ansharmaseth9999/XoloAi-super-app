(function () {
  var old = document.getElementById("xoloIndiaModal");
  if (old) old.remove();

  var modal = document.createElement("div");
  modal.id = "xoloIndiaModal";
  modal.style.cssText =
    "position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,0.78);" +
    "backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center;padding:12px";

  modal.innerHTML =
    '<div style="width:100%;max-width:760px;max-height:90vh;overflow-y:auto;background:#171717;color:#ECECEC;border:1.5px solid #E0061B;border-radius:16px;padding:16px">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">' +
        '<div><strong style="font-size:15px">XoloAI Bharat Vyapar &amp; Rozgar Suite</strong><div style="font-size:11.5px;color:#A1A1AA">Indian Dukandar, Coaching, Property &amp; Student Tools</div></div>' +
        '<button id="xiClose" type="button" style="background:#262626;color:#fff;border:1px solid #444;border-radius:8px;padding:5px 10px;cursor:pointer">Close</button>' +
      '</div>' +

      '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px" id="xiTabs">' +
        '<button type="button" data-tab="bill" style="padding:6px 11px;border-radius:8px;border:none;background:#E0061B;color:#fff;font-weight:700;cursor:pointer;font-size:12px">1. GST Bill / Estimate</button>' +
        '<button type="button" data-tab="udhaar" style="padding:6px 11px;border-radius:8px;border:1px solid #444;background:#262626;color:#fff;cursor:pointer;font-size:12px">2. Udhaar WhatsApp</button>' +
        '<button type="button" data-tab="offer" style="padding:6px 11px;border-radius:8px;border:1px solid #444;background:#262626;color:#fff;cursor:pointer;font-size:12px">3. Dukaan Offer &amp; Poster</button>' +
        '<button type="button" data-tab="scheme" style="padding:6px 11px;border-radius:8px;border:1px solid #444;background:#262626;color:#fff;cursor:pointer;font-size:12px">4. Mudra / Udyam / Sarkari</button>' +
      '</div>' +

      '<div id="xiBody"></div>' +
    '</div>';

  document.body.appendChild(modal);

  document.getElementById("xiClose").onclick = function () {
    modal.style.display = "none";
  };

  function sendToChat(promptText) {
    modal.style.display = "none";
    var inp = document.getElementById("msgInp");
    if (inp) {
      inp.value = promptText;
      inp.focus();
      if (typeof window.sendMsg === "function") window.sendMsg();
    }
  }

  function renderTab(tab) {
    var body = document.getElementById("xiBody");
    document.querySelectorAll("#xiTabs button").forEach(function (b) {
      var on = b.getAttribute("data-tab") === tab;
      b.style.background = on ? "#E0061B" : "#262626";
      b.style.border = on ? "none" : "1px solid #444";
      b.style.fontWeight = on ? "700" : "500";
    });

    if (tab === "bill") {
      body.innerHTML =
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px">' +
          '<input id="xbShop" placeholder="Aapki Dukaan ka Naam (e.g. Sharma Mobile)" style="padding:8px;border-radius:8px;border:1px solid #444;background:#212121;color:#fff">' +
          '<input id="xbCust" placeholder="Customer Naam & Phone" style="padding:8px;border-radius:8px;border:1px solid #444;background:#212121;color:#fff">' +
          '<input id="xbItem" placeholder="Item / Service (e.g. 5G Phone + Cover)" style="padding:8px;border-radius:8px;border:1px solid #444;background:#212121;color:#fff">' +
          '<div style="display:flex;gap:6px">' +
            '<input id="xbAmt" type="number" placeholder="Amount (Rs)" style="flex:1;padding:8px;border-radius:8px;border:1px solid #444;background:#212121;color:#fff">' +
            '<select id="xbGst" style="padding:8px;border-radius:8px;border:1px solid #444;background:#212121;color:#fff"><option value="18">18% GST</option><option value="12">12% GST</option><option value="5">5% GST</option><option value="0">0% No GST</option></select>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;gap:8px;margin-bottom:10px">' +
          '<button id="xbMake" type="button" style="padding:8px 14px;border-radius:8px;border:none;background:#fff;color:#111;font-weight:700;cursor:pointer">Generate Bill</button>' +
          '<button id="xbWa" type="button" style="padding:8px 14px;border-radius:8px;border:1px solid #444;background:#262626;color:#fff;cursor:pointer">Send on WhatsApp</button>' +
        '</div>' +
        '<pre id="xbOut" style="white-space:pre-wrap;background:#111;border:1px solid #333;border-radius:10px;padding:12px;font-size:12.5px;min-height:90px">Details bhar kar Generate Bill dabao...</pre>';

      document.getElementById("xbMake").onclick = function () {
        var shop = document.getElementById("xbShop").value.trim() || "XoloAI Vyapar Store";
        var cust = document.getElementById("xbCust").value.trim() || "Walk-in Customer";
        var item = document.getElementById("xbItem").value.trim() || "General Item";
        var amt = Number(document.getElementById("xbAmt").value) || 0;
        var gstRate = Number(document.getElementById("xbGst").value) || 0;
        var gstAmt = Math.round((amt * gstRate) / 100);
        var total = amt + gstAmt;
        var dt = new Date().toLocaleDateString("en-IN");
        var slip =
          "==============================\n" +
          shop.toUpperCase() + "\n" +
          "Date: " + dt + " | Bill #" + Math.floor(1000 + Math.random() * 9000) + "\n" +
          "Customer: " + cust + "\n" +
          "------------------------------\n" +
          "Item: " + item + "\n" +
          "Base Amount: Rs " + amt + "\n" +
          "GST (" + gstRate + "%): Rs " + gstAmt + "\n" +
          "TOTAL PAYABLE: Rs " + total + "\n" +
          "==============================\n" +
          "Dhanyavaad! Phir padharein.";
        document.getElementById("xbOut").textContent = slip;
      };

      document.getElementById("xbWa").onclick = function () {
        var txt = document.getElementById("xbOut").textContent;
        window.open("https://wa.me" + encodeURIComponent(txt), "_blank");
      };
    }

    if (tab === "udhaar") {
      body.innerHTML =
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px">' +
          '<input id="xuName" placeholder="Customer ka Naam (e.g. Rajesh Ji)" style="padding:8px;border-radius:8px;border:1px solid #444;background:#212121;color:#fff">' +
          '<input id="xuPhone" placeholder="WhatsApp No (91 ke saath, e.g. 919876543210)" style="padding:8px;border-radius:8px;border:1px solid #444;background:#212121;color:#fff">' +
          '<input id="xuAmt" placeholder="Baki Amount (e.g. 4500)" style="padding:8px;border-radius:8px;border:1px solid #444;background:#212121;color:#fff">' +
          '<select id="xuTone" style="padding:8px;border-radius:8px;border:1px solid #444;background:#212121;color:#fff"><option value="soft">Polite Reminder (Pehli Baar)</option><option value="firm">Urgent Reminder (7+ Din)</option><option value="final">Final Hisab Closing</option></select>' +
        '</div>' +
        '<button id="xuSend" type="button" style="padding:8px 14px;border-radius:8px;border:none;background:#fff;color:#111;font-weight:700;cursor:pointer">Direct WhatsApp Bhejo</button>';

      document.getElementById("xuSend").onclick = function () {
        var nm = document.getElementById("xuName").value.trim() || "Sir";
        var ph = document.getElementById("xuPhone").value.replace(/\D/g, "");
        var amt = document.getElementById("xuAmt").value.trim() || "0";
        var tone = document.getElementById("xuTone").value;
        var msg =
          tone === "soft"
            ? "Namaste " + nm + ", aapka Rs " + amt + " ka hisab baki hai. Suvidha anusar UPI ya cash se clear kar dein. Dhanyavaad."
            : tone === "firm"
            ? "Namaste " + nm + ", aapka Rs " + amt + " ka payment kaafi din se pending hai. Kripya aaj shaam tak jama kar dein."
            : "Namaste " + nm + ", mahine ki closing ke liye aapka Rs " + amt + " ka baki hisab aaj clear karna zaroori hai. Kripya turant update dein.";
        window.open("https://wa.me" + ph + "?text=" + encodeURIComponent(msg), "_blank");
      };
    }

    if (tab === "offer") {
      body.innerHTML =
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px">' +
          '<input id="xoShop" placeholder="Business Type (e.g. Kapde ki Dukaan, Coaching, Gym)" style="padding:8px;border-radius:8px;border:1px solid #444;background:#212121;color:#fff">' +
          '<input id="xoDeal" placeholder="Offer (e.g. 20% Discount + Free Gift)" style="padding:8px;border-radius:8px;border:1px solid #444;background:#212121;color:#fff">' +
        '</div>' +
        '<div style="display:flex;gap:8px">' +
          '<button id="xoCopyBtn" type="button" style="padding:8px 14px;border-radius:8px;border:none;background:#fff;color:#111;font-weight:700;cursor:pointer">WhatsApp Offer Likho</button>' +
          '<button id="xoImgBtn" type="button" style="padding:8px 14px;border-radius:8px;border:1px solid #E0061B;background:#262626;color:#fff;cursor:pointer">Offer Poster Image Banao</button>' +
        '</div>';

      document.getElementById("xoCopyBtn").onclick = function () {
        var s = document.getElementById("xoShop").value.trim() || "Local Shop";
        var d = document.getElementById("xoDeal").value.trim() || "Special Weekend Offer";
        sendToChat("Reply in Hinglish: Write 3 short catchy WhatsApp status and customer broadcast messages for " + s + " offering " + d + " in Uttar Pradesh.");
      };
      document.getElementById("xoImgBtn").onclick = function () {
        var s = document.getElementById("xoShop").value.trim() || "Indian Retail Shop";
        var d = document.getElementById("xoDeal").value.trim() || "Mega Sale";
