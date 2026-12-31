/* Seasonal guidance: Sri Lanka Tourism climate guide and Department of Census & Statistics rainfall seasons. District geometries: Natural Earth (CC0), via geojson-atlas. */
(() => {
  const seasonal = {"destinations":{"galle":["Galle Fort","South coast","Historic streets, oceanfront walks and boutique cafés.","LK-31",80.217,6.027,159.5,521.8],"mirissa":["Mirissa","South coast","Beach time and coastal scenery when sea conditions allow.","LK-32",80.455,5.948,189.7,531.9],"bentota":["Bentota","West coast","Relax by the lagoon and sandy shoreline.","LK-31",80.0,6.421,132.0,471.3],"ella":["Ella","Hill country","Tea-country scenery, rail journeys and gentle hikes.","LK-81",81.046,6.875,264.6,413.2],"nuwara":["Nuwara Eliya","Hill country","Tea estates, cool mountain air and scenic gardens.","LK-23",80.789,6.97,232.0,401.1],"yala":["Yala National Park","Southern dry zone","Wildlife safari when park access and weather permit.","LK-33",81.413,6.375,311.2,477.2],"kandy":["Kandy","Central hills","Temple of the Tooth, lake walks and cultural heritage.","LK-21",80.637,7.293,212.7,359.7],"sigiriya":["Sigiriya","Cultural Triangle","Explore the rock fortress and ancient gardens in cooler hours.","LK-22",80.76,7.957,228.3,274.7],"anuradhapura":["Anuradhapura","Cultural Triangle","Sacred sites, stupas and historic ruins.","LK-71",80.403,8.343,183.1,225.3],"polonnaruwa":["Polonnaruwa","Cultural Triangle","Ancient city ruins, reservoirs and heritage trails.","LK-72",81.001,7.94,258.9,276.9],"trinco":["Trincomalee","East coast","Nilaveli beaches, coastal heritage and sheltered bays.","LK-53",81.233,8.573,288.3,195.9],"pasikudah":["Pasikudah","East coast","Shallow bays and beach stays when seas are suitable.","LK-51",81.562,7.925,330.0,278.8],"arugam":["Arugam Bay","East coast","Coastal scenery and seasonal surf experiences.","LK-52",81.83,6.844,364.0,417.2],"jaffna":["Jaffna","Northern peninsula","Temples, peninsula landscapes and local cuisine.","LK-41",80.015,9.662,133.9,56.5],"minneriya":["Minneriya","Cultural Triangle","Guided dry-zone wildlife experiences when accessible.","LK-72",80.874,8.042,242.8,263.8],"colombo":["Colombo","West coast","Museums, galleries, local food and flexible indoor stops.","LK-11",79.861,6.927,114.3,406.6]},"months":[{"name":"January","short":"Jan","season":"Northeast monsoon","title":"South coast & hill country","summary":"A classic month for the south and west coasts, with tea-country scenery and a dry-zone safari as complementary experiences.","note":"North and east can still receive monsoon rain; check conditions before marine and wildlife activities.","places":["galle","mirissa","ella","yala"],"areas":["LK-31","LK-32","LK-33","LK-13","LK-81","LK-23"]},{"name":"February","short":"Feb","season":"Northeast monsoon","title":"Beaches & tea estates","summary":"The south-west typically offers attractive beach weather. Pair the coast with cooler central highlands and a wildlife day.","note":"Conditions vary by day, especially in the hills and at sea.","places":["bentota","galle","nuwara","yala"],"areas":["LK-31","LK-32","LK-33","LK-13","LK-23","LK-21"]},{"name":"March","short":"Mar","season":"First inter-monsoon","title":"Culture & the southern coast","summary":"A transition toward warmer, more humid days. Combine early-morning heritage visits with coastal time and cooler inland stops.","note":"Afternoon thundershowers become more common during this transition.","places":["sigiriya","kandy","galle","mirissa"],"areas":["LK-22","LK-21","LK-31","LK-32","LK-13"]},{"name":"April","short":"Apr","season":"First inter-monsoon","title":"Heritage & highland escapes","summary":"Explore the ancient heartland at a relaxed pace, then head into the central highlands for scenic, cooler experiences.","note":"April is often hot and humid with afternoon rain or thunderstorms; plan outdoor visits early.","places":["anuradhapura","sigiriya","nuwara","ella"],"areas":["LK-71","LK-22","LK-21","LK-23","LK-81"]},{"name":"May","short":"May","season":"Southwest monsoon","title":"East coast & ancient cities","summary":"As the south-west monsoon develops, shift beach plans toward the east and combine them with the Cultural Triangle.","note":"Rain is generally more frequent in the south-west; sea and local road conditions can vary.","places":["trinco","pasikudah","arugam","sigiriya"],"areas":["LK-53","LK-51","LK-52","LK-22","LK-71","LK-72"]},{"name":"June","short":"Jun","season":"Southwest monsoon","title":"Eastern beaches & heritage","summary":"The east generally has more favourable beach conditions than the south-west. Inland heritage stops round out a coastal itinerary.","note":"The south-west and central hill slopes may be wet; confirm weather and access before travel.","places":["trinco","pasikudah","arugam","polonnaruwa"],"areas":["LK-53","LK-51","LK-52","LK-72","LK-71"]},{"name":"July","short":"Jul","season":"Southwest monsoon","title":"East coast, wildlife & history","summary":"Choose the eastern shoreline and the dry-zone interior for a mix of ocean time, ancient monuments and wildlife experiences.","note":"Wildlife sightings and park access vary; take guided advice and check marine conditions.","places":["trinco","arugam","minneriya","anuradhapura"],"areas":["LK-53","LK-51","LK-52","LK-72","LK-71","LK-22"]},{"name":"August","short":"Aug","season":"Southwest monsoon","title":"East & the Cultural Triangle","summary":"The east remains a compelling seasonal option. Add northern culture and inland heritage to make the most of the island.","note":"Expect hot dry-zone days; the south-west and hill slopes may receive rain.","places":["jaffna","pasikudah","arugam","sigiriya"],"areas":["LK-41","LK-53","LK-51","LK-52","LK-22","LK-72","LK-71"]},{"name":"September","short":"Sep","season":"Southwest monsoon","title":"East coast & inland journeys","summary":"Enjoy the remaining south-west-monsoon season on the eastern side, with ancient cities and wildlife experiences along the way.","note":"Seasonal changes may arrive early; confirm sea conditions and park access closer to travel.","places":["trinco","pasikudah","polonnaruwa","minneriya"],"areas":["LK-53","LK-51","LK-52","LK-72","LK-71","LK-22"]},{"name":"October","short":"Oct","season":"Second inter-monsoon","title":"Flexible heritage & nature","summary":"This is an unsettled transition month. Choose flexible inland heritage and nature stops with time for indoor alternatives.","note":"Heavy showers can occur anywhere on the island. The highlighted areas are itinerary ideas, not dry-weather guarantees.","places":["anuradhapura","polonnaruwa","kandy","colombo"],"areas":["LK-71","LK-72","LK-21","LK-11"]},{"name":"November","short":"Nov","season":"Second inter-monsoon","title":"Culture & flexible coastal stays","summary":"The south and west begin moving toward their beach season, but rain can remain widespread. Keep plans adaptable.","note":"Check forecasts, road access and sea conditions; build indoor heritage or city stops into the itinerary.","places":["galle","bentota","kandy","colombo"],"areas":["LK-31","LK-13","LK-21","LK-11"]},{"name":"December","short":"Dec","season":"Northeast monsoon","title":"South-west coast & scenic hills","summary":"The south-west coast is generally a good seasonal choice as the north-east monsoon sets in. Add scenic highlands and culture.","note":"North and east may be wetter; check actual weather and marine conditions before departure.","places":["galle","mirissa","nuwara","ella"],"areas":["LK-31","LK-32","LK-13","LK-23","LK-81","LK-21"]}]};
  const root = document.querySelector('#seasonal-explorer');
  if (!root) return;
  const buttons = [...root.querySelectorAll('[data-season-month]')];
  const districts = [...root.querySelectorAll('[data-district]')];
  const pins = root.querySelector('[data-season-pins]');
  const destinations = root.querySelector('[data-season-destinations]');
  const mapDesc = root.querySelector('#tb-season-svg-desc');
  const svgNS = 'http://www.w3.org/2000/svg';
  const field = name => root.querySelector('[data-season-' + name + ']');
  let selected = 0;

  function element(tag, css, value) {
    const node = document.createElement(tag);
    if (css) node.className = css;
    if (value !== undefined) node.textContent = value;
    return node;
  }
  function svgNode(tag, attrs, value) {
    const node = document.createElementNS(svgNS, tag);
    Object.entries(attrs).forEach(([k,v]) => node.setAttribute(k, String(v)));
    if (value !== undefined) node.textContent = value;
    return node;
  }
  function setMonth(index) {
    if (!Number.isInteger(index) || index < 0 || index >= seasonal.months.length) return;
    selected = index;
    const info = seasonal.months[index];
    const areas = new Set(info.areas);
    buttons.forEach((btn,i) => btn.setAttribute('aria-pressed', String(i === selected)));
    field('map-month').textContent = info.name;
    field('label').textContent = info.name + ' · ' + info.season;
    field('title').textContent = info.title;
    field('summary').textContent = info.summary;
    field('note').textContent = info.note;
    districts.forEach(district => district.classList.toggle('is-recommended', areas.has(district.dataset.district)));
    const pinNodes = [];
    const rows = [];
    const names = [];
    info.places.forEach((place,i) => {
      const [name,region,description,district,lon,lat,x,y] = seasonal.destinations[place];
      names.push(name);
      const pin = svgNode('g',{class:'tb-map-pin',transform:'translate(' + x + ' ' + y + ')'});
      pin.append(
        svgNode('title',{},name),
        svgNode('circle',{class:'tb-map-pin-halo',r:12}),
        svgNode('circle',{class:'tb-map-pin-dot',r:8.5}),
        svgNode('text',{y:'.3','dominant-baseline':'central','text-anchor':'middle'},i+1)
      );
      pinNodes.push(pin);
      const item = element('li');
      const number = element('span','tb-season-number',i+1);
      number.setAttribute('aria-hidden','true');
      const text = element('div');
      text.append(element('h4','',name),element('p','',description));
      item.append(number,text,element('span','tb-season-region',region));
      rows.push(item);
    });
    pins.replaceChildren(...pinNodes);
    destinations.replaceChildren(...rows);
    mapDesc.textContent = info.name + ' suggested stops: ' + names.join(', ') + '. Highlighted areas show the recommended districts for this seasonal guide, not live weather.';
  }
  buttons.forEach(btn => btn.addEventListener('click',() => setMonth(Number(btn.dataset.seasonMonth))));
  const monthGrid = root.querySelector('.tb-month-grid');
  monthGrid.addEventListener('keydown',event => {
    if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(event.key)) return;
    const focused = buttons.indexOf(event.target);
    if (focused < 0) return;
    const columns = getComputedStyle(monthGrid).gridTemplateColumns.split(/\s+/).length || 6;
    const offset = {ArrowLeft:-1,ArrowRight:1,ArrowUp:-columns,ArrowDown:columns}[event.key];
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? 11 : (focused + offset + 12) % 12;
    event.preventDefault();
    setMonth(next);
    buttons[next].focus();
  });
  setMonth(0);
})();
