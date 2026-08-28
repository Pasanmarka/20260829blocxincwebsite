/* 온라인 견적서 빌더 — 품목 체크 → 견적서 PDF 다운로드 (html2canvas + jsPDF, 전부 자체 호스팅)
   단가는 킥오프에서 확정 전이므로 "별도 협의"로 표기 — 확정 시 아래 ITEMS에 price(원)만 채우면 금액·합계가 자동 계산됨 */
(function () {
  'use strict';

  var ITEMS = [
    { code: 'BLO-100', name: '전열교환기 BLO-100', price: null },
    { code: 'BLO-200', name: '전열교환기 BLO-200', price: null },
    { code: 'BLO-300', name: '전열교환기 BLO-300', price: null },
    { code: 'BLO-001', name: '공기순환기 BLO-001', price: null },
    { code: 'BLO-002', name: '공기순환기 BLO-002', price: null },
    { code: 'BLO-003', name: '공기순환기 BLO-003', price: null },
    { code: 'ACC-SET', name: '부속자재 일체 (덕트·디퓨저·댐퍼·컨트롤러)', price: null }
  ];

  var tbody = document.getElementById('quote-items');
  var btn = document.getElementById('quote-download');
  if (!tbody || !btn) return;

  ITEMS.forEach(function (it, i) {
    var tr = document.createElement('tr');
    tr.innerHTML =
      '<td style="text-align:center"><input type="checkbox" id="qi-' + i + '" data-idx="' + i + '" aria-label="' + it.name + ' 선택"></td>' +
      '<th scope="row" style="font-weight:600"><label for="qi-' + i + '">' + it.name + '</label></th>' +
      '<td><input type="number" min="1" max="999" value="1" id="qq-' + i + '" aria-label="' + it.name + ' 수량"></td>';
    tbody.appendChild(tr);
  });

  function fmt(n) { return n.toLocaleString('ko-KR'); }

  btn.addEventListener('click', function () {
    var err = document.getElementById('quote-err');
    var picked = [];
    ITEMS.forEach(function (it, i) {
      if (document.getElementById('qi-' + i).checked) {
        var q = parseInt(document.getElementById('qq-' + i).value, 10);
        if (!(q >= 1)) q = 1;
        picked.push({ name: it.name, qty: q, price: it.price });
      }
    });
    if (!picked.length) { if (err) err.style.display = 'block'; return; }
    if (err) err.style.display = 'none';

    // 견적서 문서 채우기
    var now = new Date();
    var dateStr = now.getFullYear() + '. ' + String(now.getMonth() + 1).padStart(2, '0') + '. ' + String(now.getDate()).padStart(2, '0');
    var customer = (document.getElementById('quote-customer') || {}).value || '';
    document.getElementById('qd-date').textContent = dateStr;
    document.getElementById('qd-customer').textContent = customer ? customer + ' 귀중' : '고객 귀중';

    var rows = '';
    var total = 0, hasPrice = true;
    picked.forEach(function (p, idx) {
      var amount = (p.price != null) ? p.price * p.qty : null;
      if (amount == null) hasPrice = false; else total += amount;
      rows += '<tr><td style="text-align:center">' + (idx + 1) + '</td><td>' + p.name + '</td>' +
        '<td style="text-align:center">' + p.qty + '</td>' +
        '<td style="text-align:right">' + (p.price != null ? fmt(p.price) + '원' : '별도 협의') + '</td>' +
        '<td style="text-align:right">' + (amount != null ? fmt(amount) + '원' : '별도 협의') + '</td></tr>';
    });
    document.getElementById('qd-rows').innerHTML = rows;
    document.getElementById('qd-total').textContent = hasPrice ? fmt(total) + '원 (VAT 별도)' : '별도 협의 (담당자 확인 후 회신)';

    btn.disabled = true;
    var prevLabel = btn.textContent;
    btn.textContent = 'PDF 생성 중...';

    var doc = document.getElementById('quote-doc');
    html2canvas(doc, { scale: 2, backgroundColor: '#ffffff' }).then(function (canvas) {
      var pdf = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4' });
      var pageW = 210, pageH = 297;
      var imgH = canvas.height * pageW / canvas.width;
      if (imgH <= pageH) {
        pdf.addImage(canvas.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, pageW, imgH);
      } else {
        // 여러 페이지 분할
        var pagePx = Math.floor(canvas.width * pageH / pageW);
        for (var y = 0, page = 0; y < canvas.height; y += pagePx, page++) {
          var slice = document.createElement('canvas');
          slice.width = canvas.width;
          slice.height = Math.min(pagePx, canvas.height - y);
          slice.getContext('2d').drawImage(canvas, 0, y, canvas.width, slice.height, 0, 0, canvas.width, slice.height);
          if (page > 0) pdf.addPage();
          pdf.addImage(slice.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, pageW, slice.height * pageW / canvas.width);
        }
      }
      var ymd = now.getFullYear() + String(now.getMonth() + 1).padStart(2, '0') + String(now.getDate()).padStart(2, '0');
      pdf.save('BLOCX_견적서_' + ymd + '.pdf');
    }).catch(function () {
      if (err) { err.textContent = 'PDF 생성에 실패했습니다. 잠시 후 다시 시도해 주세요.'; err.style.display = 'block'; }
    }).finally(function () {
      btn.disabled = false;
      btn.textContent = prevLabel;
    });
  });
})();
