
let btnsub = document.getElementById('show')
let nsen = document.getElementById('nsen')
let senadd = document.getElementById('senadd')
let senphone = document.getElementById('senphone')
let shwad = document.getElementById('showaddress')
let shrev = document.getElementById('shna')
let showname = document.getElementById('showname')
let shnr = document.getElementById('shownamerec')
let shadrev = document.getElementById('showaddrev')
let shph = document.getElementById('showphonerev')
let  homemus = document.getElementById('homemus')
let  homemur = document.getElementById('homemur')
let  shphone = document.getElementById('showphone')
btnsub.addEventListener('click', ()=>{

//ผู้ส่ง
showname.innerHTML =  `<B> ชื่อผู้ส่ง </b> : ` +  $("#nsen").val();
shwad.innerHTML =  `<b> ที่อยู่ผู้ส่ง </b> : ` + $("#homemus").val()+
                        ` <b> ตำบล /แขวง </b>: ` + $('#district').val() +
                        ` \u00A0 <b> อำเภอ /เขต</b> : ` + $('#amphoe').val() + 
                        ` \u00A0<b> จังหวัด </b> : ` + $('#province').val() + 
                        `\u00A0<b> รหัสไปรณีย์ </b> : ` + $('#zipcode').val();
shphone.innerHTML =  `<b> เบอร์โทรผู้ส่ง </b> : ` +  $("#senphone").val();

//ผู้รับ
shnr.innerHTML =  `<B> ชื่อผู้รับ </b> : ` +  $("#recna").val();
shadrev.innerHTML =  `<b> ที่อยู่ผู้รับ </b> : ` + $("#homemur").val()+
                        ` <b> ตำบล /แขวง</b>: ` + $('#district2').val() +
                        ` \u00A0 <b> อำเภอ /เขต</b> : ` + $('#amphoe2').val() + 
                        ` \u00A0<b> จังหวัด </b> : ` + $('#province2').val() + 
                        `\u00A0<b> รหัสไปรณีย์ </b> : ` + $('#zipcode2').val();
shph.innerHTML =  `<b> เบอร์โทรผู้รับ </b> : ` +  $("#revphone").val();


// shnr.innerHTML =  `ชื่อผู้รับ : ` +  $("#recna").val();
// shaddrev.innerHTML =  `ที่อยู่ผู้รับ : ` +  $("#revaadd").val();
// shph.innerHTML =  `เบอร์โทรผู้รับ : ` +  $("#revphone").val();

localStorage.setItem('homemus',homemus.value)
localStorage.setItem('nsen', nsen.value);
localStorage.setItem('district', district.value);
localStorage.setItem('amphoe', amphoe.value);
localStorage.setItem('province', province.value);
localStorage.setItem('zipcode', zipcode.value);
localStorage.setItem('senphone', senphone.value);

localStorage.setItem('homemur',homemur.value)
localStorage.setItem('recna', recna.value);
localStorage.setItem('district2', district2.value);
localStorage.setItem('amphoe2', amphoe2.value);
localStorage.setItem('province2', province2.value);
localStorage.setItem('zipcode2', zipcode2.value);
localStorage.setItem('revphone', revphone.value);

window.location.href = "prints.html"

});








