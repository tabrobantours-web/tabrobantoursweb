(() => {
  const tours = {"southern-beach-escape": {"title": "Southern Beach Escape", "duration": "3 days / 2 nights"}, "colombo-kandy-city-tour": {"title": "Colombo & Kandy City Tour", "duration": "4 days / 3 nights"}, "cultural-triangle-tour": {"title": "Cultural Triangle Tour", "duration": "5 days / 4 nights"}, "sri-lanka-classic-tour": {"title": "Sri Lanka Classic Tour", "duration": "7 days / 6 nights"}, "hill-country-scenic-train-journey": {"title": "Hill Country & Scenic Train Journey", "duration": "6 days / 5 nights"}, "wildlife-safari-adventure": {"title": "Wildlife & Safari Adventure", "duration": "7 days / 6 nights"}, "sri-lanka-family-holiday": {"title": "Sri Lanka Family Holiday", "duration": "8 days / 7 nights"}, "romantic-honeymoon-escape": {"title": "Romantic Honeymoon Escape", "duration": "7 days / 6 nights"}, "sri-lanka-highlights": {"title": "Sri Lanka Highlights", "duration": "10 days / 9 nights"}, "sri-lanka-wellness-ayurveda-retreat": {"title": "Sri Lanka Wellness & Ayurveda Retreat", "duration": "10 days / 9 nights"}, "ultimate-sri-lanka-discovery": {"title": "Ultimate Sri Lanka Discovery", "duration": "14 days / 13 nights"}, "ramayana-ravana-heritage-trail": {"title": "Ramayana & Ravana Heritage Trail", "duration": "8 days / 7 nights"}, "sri-lanka-indian-family-culture-holiday": {"title": "Sri Lanka Indian Family & Culture Holiday", "duration": "6 days / 5 nights"}};
  const key = new URLSearchParams(window.location.search).get('package');
  if (!key || !Object.prototype.hasOwnProperty.call(tours,key)) return;
  const tour = tours[key];
  const form=document.getElementById('trip-planner');
  if (!form) return;
  const field=form.querySelector('[name="selected_itinerary"]');
  field.value=tour.title; field.disabled=false;
  form.querySelector('[name="duration"]').value=tour.duration;
  const banner=document.querySelector('[data-selected-itinerary]');
  if (banner) { banner.hidden=false; banner.textContent='Selected itinerary: '+tour.title+' · '+tour.duration; }
})();
