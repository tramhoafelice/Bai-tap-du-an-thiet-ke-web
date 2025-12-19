// Đánh dấu link active theo trang hiện tại
(function () {
  try {
    var path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    var links = document.querySelectorAll('.hRight a[href]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      var href = (a.getAttribute('href') || '').toLowerCase();
      if (href === path || (path === '' && href === 'index.html')) {
        a.classList.add('active');
      }
    }
  } catch (e) {}
})();

// Xử lý form Liên hệ trong media.html
function sendMessage(event) {
  event.preventDefault();
  try {
    var form = event.target;
    var fields = form.querySelectorAll('input, textarea');
    var name = fields[0] && fields[0].value ? fields[0].value.trim() : '';
    var email = fields[1] && fields[1].value ? fields[1].value.trim() : '';
    var msg = fields[2] && fields[2].value ? fields[2].value.trim() : '';

    if (!name || !email || !msg) {
      alert('Vui lòng điền đầy đủ thông tin.');
      return;
    }
    alert('Cảm ơn bạn, ' + name + '! Chúng tôi đã nhận được tin nhắn.');
    form.reset();
  } catch (e) {}
}
