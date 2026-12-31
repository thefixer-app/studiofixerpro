// Where Google sends the line producer back. It hands the one-time code to The Fixer's sending program and shows the answer.
// SEND_TO stays empty until that program exists. While it is empty nothing leaves this page.
(function () {
  var SEND_TO = 'https://script.google.com/macros/s/AKfycbxi3x_NIjjhc_lALvv8y9fcsY5OjR6mLFG0ybErxG632gDCdZtucZGx1_KT0vutPDXtFg/exec';
  var q = new URLSearchParams(location.search), code = q.get('code'), state = q.get('state'), error = q.get('error');
  if (location.search) history.replaceState(null, '', location.pathname);   // take the code out of the address bar
  function show(head, text) { document.getElementById('head').textContent = head; document.getElementById('msg').textContent = text; }
  var again = ' You can close this page and try again from The Fixer.';
  if (error) return show('Not approved', 'You did not approve, so nothing was saved.' + again);
  if (!code || !state) return show('Nothing to do here', 'Open The Fixer to switch on contract mail.');
  if (!SEND_TO) return show('Not switched on yet', 'Contract mail is not switched on here yet. Nothing was saved. You can close this page.');
  show('One moment', 'Finishing. Keep this page open.');
  var WHY = {
    nosend: 'The box that allows sending was not ticked, so contract mail is not on.',
    address: 'You approved with a different email address from the one The Fixer has for you, so contract mail is not on.',
    old: 'This approval page is out of date, so contract mail is not on.'
  };
  fetch(SEND_TO, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'approve', code: code, state: state }), credentials: 'omit' })
    .then(function (r) { return r.json(); })
    .then(function (a) {
      if (a && a.ok) return show('Contract mail is on', 'Mail about contracts on your new shows now leaves from ' + String(a.email) + '. You can close this page and go back to The Fixer.');
      show('Not switched on', ((a && WHY[a.why]) || 'Contract mail is not on.') + again);
    })
    .catch(function () { show('No answer', 'We do not know whether contract mail is on. Open The Fixer and look before you try again.'); });
})();
