const service = document.querySelector('#service');
const repairs = document.querySelector('#repairs');
const total = document.querySelector('#total');

function showEstimate() {
  const count = Math.max(0, Math.floor(Number(repairs.value) || 0));
  total.textContent = 'EUR ' + (Number(service.value) + count * 5);
}

service.addEventListener('change', () => {
  // A repair can be ordered on its own: start with one small repair (EUR 5).
  if (service.value === '0' && Number(repairs.value) === 0) {
    repairs.value = '1';
  }
  showEstimate();
});
repairs.addEventListener('input', showEstimate);
showEstimate();

const booking = document.querySelector('#booking');
const message = document.querySelector('#message');
booking.addEventListener('submit', (event) => {
  event.preventDefault();
  message.textContent = 'Nothing was sent and nothing was booked: this page cannot take bookings yet.';
});
