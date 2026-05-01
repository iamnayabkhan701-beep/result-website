let result = document.querySelector('.Result')
let addstudent = () => {
    result.innerHTML = `
    <div class="pageWrapper">
        <div class="resultSheet">
         <div class="head">
            <div class="F_logo">
                <img src="logo.jpeg" alt="logo">
                <h5>Kids Schooling System</h5>
            </div>
        </div>
<div class="First_Line">
<input type="text" name="name" size="25" placeholder="Enter Roll Number" id="rollnum"/>
<input type="text" name="name" size="28" placeholder="Enter Name" id="yourname"/>
</div>
<div class="First_Line">
<input type="text" name="name" size="25" placeholder="Enter Class" id="class"/>
<input type="text" name="name" size="28" placeholder="Section"/>
</div>
<h4 class="h4Text">Enter Markes</h4>
<div class="First_Line">
<input type="text" name="name" size="25" placeholder="English" id="eng"/>
<input type="text" name="name" size="28" placeholder="Urdu" id="urdu"/>
</div>
<div class="First_Line">
<input type="text" name="name" size="25" placeholder="Math" id="math"/>
<input type="text" name="name" size="28" placeholder="Islamiyat" id="isl"/>
</div>
<div class="First_Line">
<input type="text" name="name" size="25" placeholder="Science" id="sci"/>
<input type="text" name="name" size="28" placeholder="Social Studies" id="sst"/>
</div>
            
        <button class="resBtn">Show Result</button>
        </div>
    </div>
    `;

    // 👇 button ko select karo
let btn = document.querySelector('.resBtn');
 let showResult = () => {
let eng = document.getElementById('eng').value;
let urdu = document.getElementById('urdu').value;
let math = document.getElementById('math').value;
let isl = document.getElementById('isl').value;
let sci = document.getElementById('sci').value;
let sst = document.getElementById('sst').value;
let totalmarkes=parseFloat(eng) + parseFloat(urdu) + parseFloat(math) + parseFloat(isl) + parseFloat(sci) + parseFloat(sst);
let perc = (totalmarkes/600) * 100;
 let grades = "";
 if(perc<= 100 && perc>=80){
     grades = 'A';
    }else if(perc<= 79 && perc>=60){
        grades = 'B';
    }else if(perc<= 59 && perc>=40){
        grades = 'C';
    }else{
        grades= 'F';
    }


result.innerHTML = `
<div class="pageWrapperCard">
  <div class="resultCard">
        <div class="C_head">
        <div class="C_logo">
            <img src="logo.jpeg" alt="logo">
             <h3>Kids Schooling System</h3>
        </div>
         </div>
              <h2>Student Report Card</h2>
                 <h4>
                Total: ${totalmarkes}<br/>
                Percentage: ${perc.toFixed(2)}%<br/>
                Grade: ${grades}
                </h4>
                <div class="stamp">
                <img src="logo img.jpeg"
                </div>
                <button class="cardBtn"onclick="printPage()">Print</button>
            </div>
        </div>
        `;
 window.printPage = function () {
    window.print();
};
    };
    btn.addEventListener('click', showResult);
    };     




















