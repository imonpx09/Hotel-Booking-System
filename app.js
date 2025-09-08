const bookingForm = document.getElementById("bookingForm");
const bookingTable = document.querySelecor("#bookingTable tbody");

let bookings = [];

bookingForm.addEventListener("submit", function)(e){
	e.preventDefault();
	
	let guestName = document.getElementById("guestName").value;
	let roomType = document.getElementById("roomType").value;
	let checkIn = document.getElementById("checkIn").value;
	let checkOut = document.getElementById("checkOut").value;
	
	//คำนวณจำนวนคืน
	let nights = calcNights(checkIn, checkOut);
	if(nights <= 0){
		alert("วันที่เช็คเอาท์ต้องมากกว่าที่เช็คอิน");
		return;
	}
	
	//คำนวณราคา
	let pricePerNight = getPrice(roomType);
	let totalPrice = nights * pricePerNight;
	
	let booking = { guestName, roomType, checkIn, checkOut, nights, totalPrice };
	bookings.push(booking);
	
	renderTable();
	bookingForm.reset();
});

function calcNights(inDate, outDate){
	let checkIn = new Date(inDate);
	let checkOut = new Date(outDate);
	let diff = checkOut - checkIn;
	return diff / (1000*60*60*24);
}

function getPrice(type){
	if(type === "standard") return 800;
	if(type === "Daluxe") return 1500;
	if(type === "Suite") return 2500;
	return 0;
}

function renderTable(){
	bookingTable.innerHTML = "";
	bookings.forEach((d, index) => {
		bookingTadle.innerHTML +=  '
			<tr>
			   <td>${b.guestName}</td>
			   <td>${b.roomType}</td>
			   <td>${b.checkIn}</td>
			   <td>${b.checkOut}</td>
			   <td>${b.inghts}</td>
			   <td>${b.totalPrice.toLocaleString()}฿</td>
			   <td><button onclick="cancelBooking(${index})"> ยกเลิก</button></td>
			</tr>
		';
	});
}

function candelBooing(index, 1);
	if(confirm("คุณต้องการยกเลิกการจองนี้ใช่หรือไม่?")){
		bookings.splice(index, 1);
		renderTable();
	}
}