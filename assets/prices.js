/* Kath Notary prices: the single place to change a price.
   Every price on the website is filled in from this list when the page loads.
   Change a value below, upload this one file, and every page updates. */
window.KN_PRICES = {
  first:      '$50',   // first document (affidavits, declarations, travel consent, vehicle, divorce, CCDC, other forms)
  addl:       '$25',   // each additional document at the same appointment
  holiday:    '$40',   // holiday price for a new client's first document
  holidayEnd: 'January 30, 2027',
  ctc_first:  '$50',   // certified true copy, first copy
  ctc_addl:   '$20',   // each additional certified true copy
  exhibit:    '$15',   // exhibit stamp, per exhibit
  witness:    '$10',   // witness provided for other documents
  agreement:  '$75',   // separation, cohabitation or other agreement witnessing
  will:       '$115',  // will or power of attorney, per document
  willpoa2:   '$199',  // will and two powers of attorney
  couples:    '$299',  // two wills and four powers of attorney
  business:   '$399'   // business package: ten commissionings within six months
};
(function () {
  function fill() {
    var P = window.KN_PRICES, els = document.querySelectorAll('[data-p]');
    for (var i = 0; i < els.length; i++) { var v = P[els[i].getAttribute('data-p')]; if (v) els[i].textContent = v; }
  }
  if (document.readyState !== 'loading') fill(); else document.addEventListener('DOMContentLoaded', fill);
})();
