


//built based on Leaflet's "quick-start" guide
import {LeafletMap, TileLayer, Marker, Circle, Polygon, Popup, } from 'leaflet';
        const map = new LeafletMap('leaflet').setView([41.52, -88.15], 13)
        new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
		maxZoom: 19,
		attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
		}).addTo(map);


class Place{
    constructor(name, lat, long){
        this.name = name
        this.lat = lat
        this.long = long;
    }

    giveName(){
        return this.name;
    }

}        
        function flyTest() {
            map.flyTo([41.316, -89.037], 13)
        }
        map.on("click", flyTest)
        const placeNames = ["Starved Rock State Park", "Midewin Tallgrass Prairie", "Des Plaines State Fish and Wildlife Area", "Goose Lake State Prairie"]

        //GPS coordinates found using gps-coordinates.net
const placeLat = [41.312912, 41.3744667, 41.378209, 41.365901]
const placeLong = [-88.975456, -88.149815,-88.215373,-88.304292]
for(let i = 0; i < placeLat.length; i++){
    const placeMarker = new Marker([placeLat[i],placeLong[i]]).addTo(map)
}
let places = [];

for(let i= 0; i < placeNames.length; i++){
    const parkObj = new Place(placeNames[i], placeLat[i], placeLong[i]);
        places.push(parkObj);
    }
const parkSelection = document.createElement("select");
document.body.append(parkSelection);
        

for(let i = 0; i < placeNames.length; i++){
            
    const selectName = document.createElement("option");
    selectName.value = i;
    selectName.textContent = places[i].giveName();
    parkSelection.append(selectName);

}
function parkFly(lat, long){
        map.flyTo([lat, long], 16);
    }

function handleSelect(){
    alert("hi");
    const flying = places[parkSelection.value]
    parkFly(flying.lat, flying.long);
}
parkSelection.addEventListener("change", handleSelect);
