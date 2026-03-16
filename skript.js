jQuery(document).ready(function(){
  // This button will increment the value
  $('[data-quantity="plus"]').click(function(e){
      // Stop acting like a button
      e.preventDefault();
      // Get the field name
      fieldName = $(this).attr('data-field');
      // Get its current value
      var currentVal = parseInt($('input[name='+fieldName+']').val());
      // If is not undefined
      if (!isNaN(currentVal)) {
          // Increment
          $('input[name='+fieldName+']').val(currentVal + 1);
      } else {
          // Otherwise put a 0 there
          $('input[name='+fieldName+']').val(0);
      }
  });
  // This button will decrement the value till 0
  $('[data-quantity="minus"]').click(function(e) {
      // Stop acting like a button
      e.preventDefault();
      // Get the field name
      fieldName = $(this).attr('data-field');
      // Get its current value
      var currentVal = parseInt($('input[name='+fieldName+']').val());
      // If it isn't undefined or its greater than 0
      if (!isNaN(currentVal) && currentVal > 0) {
          // Decrement one
          $('input[name='+fieldName+']').val(currentVal - 1);
      } else {
          // Otherwise put a 0 there
          $('input[name='+fieldName+']').val(0);
      }
  });
});

document.addEventListener('DOMContentLoaded', function () {
  const odrasliUlaznica = 4;  
  const djecaUlaznica = 3;  
  const manjaDjecaUlaznica = 2;

  function ukupnaCijena() {
      const brojOdraslih = document.getElementsByName('quantity')[0].value;
      const brojDjece = document.getElementsByName('broj')[0].value;
      const brojManjeDjece = document.getElementsByName('djeca2')[0].value;

      const ukupno = (brojOdraslih * odrasliUlaznica) + (brojDjece * djecaUlaznica) + (brojManjeDjece * manjaDjecaUlaznica);
      document.getElementById('izracun').value = ukupno + ' EUR';
  }

  document.querySelectorAll('.input-group-field').forEach(input => {
      input.addEventListener('change', ukupnaCijena);
  });

  document.querySelectorAll('.input-group-button button').forEach(button => {
      button.addEventListener('click', function () {
          setTimeout(ukupnaCijena, 100);
      });
  });

  ukupnaCijena();
});
