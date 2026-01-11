let map,userPos,route=[],line

const icons={
home:L.icon({iconUrl:"https://cdn-icons-png.flaticon.com/512/25/25694.png",iconSize:[32,32],iconAnchor:[16,32]}),
work:L.icon({iconUrl:"https://cdn-icons-png.flaticon.com/512/1483/1483336.png",iconSize:[32,32],iconAnchor:[16,32]}),
fav:L.icon({iconUrl:"https://cdn-icons-png.flaticon.com/512/1828/1828884.png",iconSize:[32,32],iconAnchor:[16,32]})
}

const places=[
{name:"Central Park",lat:40.785091,lng:-73.968285,type:"park",desc:"Big park"},
{name:"Eiffel Tower",lat:48.8584,lng:2.2945,type:"landmark",desc:"Paris tower"},
{name:"Colosseum",lat:41.8902,lng:12.4922,type:"landmark",desc:"Roman arena"}
]

const parks=L.layerGroup(),landmarks=L.layerGroup()

const osm=L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19})
const dark=L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png")
const topo=L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png")

navigator.geolocation.getCurrentPosition(p=>{
userPos=[p.coords.latitude,p.coords.longitude]

map=L.map("map").setView(userPos,18)
osm.addTo(map)

L.control.layers({OSM:osm,Dark:dark,Topo:topo},{Parks:parks,Landmarks:landmarks}).addTo(map)

L.marker(userPos).addTo(map)
L.circle(userPos,{radius:p.coords.accuracy,color:"green",fillColor:"rgba(62,240,62,.5)"}).addTo(map)

places.forEach(x=>{
const icon=x.type==="park"?icons.fav:icons.work
const m=L.marker([x.lat,x.lng],{icon}).bindPopup(`<b>${x.name}</b><br>${x.desc}<br>${x.lat},${x.lng}`)
if(x.type==="park")parks.addLayer(m)
else landmarks.addLayer(m)
})

parks.addTo(map)
landmarks.addTo(map)

map.on("click",e=>{
const d=L.latLng(userPos).distanceTo(e.latlng)
alert("Distance: "+(d/1000).toFixed(2)+" km / "+(d*0.000621371).toFixed(2)+" miles")

route.push(e.latlng)
if(line)map.removeLayer(line)
line=L.polyline(route).addTo(map)

if(route.length>1){
let t=0
for(let i=1;i<route.length;i++)t+=route[i-1].distanceTo(route[i])
alert("Route: "+(t/1000).toFixed(2)+" km")
}
})
},
e=>{
if(e.code===1)alert("Permission denied")
else if(e.code===2)alert("Location unavailable")
else alert("Timeout")
})

document.getElementById("add").onclick=()=>{
map.once("click",e=>{
const i=document.getElementById("icon").value
L.marker(e.latlng,{icon:icons[i]}).addTo(map)
})
}

document.getElementById("searchBtn").onclick=()=>{
const q=document.getElementById("search").value.toLowerCase()
const p=places.find(x=>x.name.toLowerCase().includes(q))
if(p)map.flyTo([p.lat,p.lng],18)
}

document.getElementById("clear").onclick=()=>{
route=[]
if(line)map.removeLayer(line)
}
