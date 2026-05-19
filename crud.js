
let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let create = document.getElementById('create');
let mode ='create';
let index;
//get total 
function getTotal(){
    if(price.value!='' )
    {
        total.innerHTML=(+price.value + +taxes.value + +ads.value) - +discount.value;
        total.style.background = 'green';
    }
    else{
        total.innerHTML='';
        total.style.background='#750b03';
    }
}
taxes.onkeyup=getTotal;
price.onkeyup=getTotal;
ads.onkeyup=getTotal;
discount.onkeyup=getTotal;

//create product 
let dataproduct;
if(localStorage.products !=null){
    dataproduct =JSON.parse(localStorage.products);
}
else{
    dataproduct=[];
}

create.onclick = function (){
    let product ={
        title:title.value,
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        total:total.innerHTML,
        category:category.value,
        count:count.value
    }
   if(title.value!=''&& price.value!='' && category.value!='' 
    && isNaN(category.value)&& isNaN(title.value)){
     if(mode==='create')
    { if(count.value>1 && count.value <51){
        for(let i=0; i<count.value;i++){
            dataproduct.push(product);
        }
        clearInputs();
    }
    else{
        dataproduct.push(product);
        clearInputs();
    }}
    else{
        dataproduct[index]=product;
        mode='create'
        count.style.display='block';
        create.innerHTML='Create';
        clearInputs()
    }
   }
   else{
    alert('Please enter valid data');
    
   }
    localStorage.setItem('products' , JSON.stringify(dataproduct));
    
    showProduct();
}

//clear inputs 
function clearInputs(){
    title.value='';
    price.value='';
    taxes.value='';
    ads.value='';
    discount.value='';
    count.value='';
    category.value='';
    total.innerHTML='';
    total.style.background='#750b03';
}

//read
function showProduct(){
    let table ='';
    for(let i=0;i<dataproduct.length;i++)
    {
        table+=`
                    <tr>
                        <td>${i+1}</td>
                        <td>${dataproduct[i].title}</td>
                        <td>${dataproduct[i].price}</td>
                        <td>${dataproduct[i].taxes}</td>
                        <td>${dataproduct[i].ads}</td>
                        <td>${dataproduct[i].discount}</td>
                        <td>${dataproduct[i].total}</td>
                        <td>${dataproduct[i].category}</td>
                        <td><button id="update" onclick="updateProduct(${i})" >UPDATE</button></td>
                        <td><button id="delete" onclick="deleteProduct(${i})">DELETE</button></td>
                    </tr>
        `;
    }
    document.getElementById('tbody').innerHTML=table;
    let deleteall=document.getElementById('deleteall');
    if(dataproduct.length>0 ){
        
        deleteall.innerHTML=`
        <button onclick="deleteAll()">Delete All(${dataproduct.length})</button>
        `
    }
    else{
        deleteall.innerHTML='';
    
    }
}
showProduct();
//deleteAll
function deleteAll(){
    let confirmDelete = confirm("Are you sure you want to delete all products?");

    if (confirmDelete) {
        localStorage.clear();
        dataproduct.splice(0);
        showProduct();
    }
}

//delete
function deleteProduct(i){
    
    let confirmDelete = confirm("Are you sure?");

    if (confirmDelete === true) {
        dataproduct.splice(i, 1);
        localStorage.products = JSON.stringify(dataproduct);
        showProduct();
    }
}

//update
function updateProduct(i){
    title.value=dataproduct[i].title;
    price.value=dataproduct[i].price;
    taxes.value=dataproduct[i].taxes;
    ads.value=dataproduct[i].ads;
    discount.value=dataproduct[i].discount;
    category.value=dataproduct[i].category;
    getTotal();
    count.style.display='none';
    create.innerHTML='Update Product';
    mode ='update';
    index=i;
    scroll({
        top:0,
        behavior:"smooth"
    });


}

//search by title , category
let searchMode='title';
function getSearch(id){
    let search =document.getElementById('search');
    if(id=='searchtitle')
    {
        searchMode='title';
        search.placeholder='Searsh By Title';
    }
    else{
        searchMode='category';
        search.placeholder='Searsh By Category';
    }
    search.focus();
    search.value='';
    showProduct();
}
function serchproduct(value){
    let table='';
    
        if(searchMode=='title'){
            for(let i=0;i<dataproduct.length;i++){
                if(dataproduct[i].title.includes(value)){
                table+=`
                    <tr>
                        <td>${i+1}</td>
                        <td>${dataproduct[i].title}</td>
                        <td>${dataproduct[i].price}</td>
                        <td>${dataproduct[i].taxes}</td>
                        <td>${dataproduct[i].ads}</td>
                        <td>${dataproduct[i].discount}</td>
                        <td>${dataproduct[i].total}</td>
                        <td>${dataproduct[i].category}</td>
                        <td><button id="update" onclick="updateProduct(${i})" >UPDATE</button></td>
                        <td><button id="delete" onclick="deleteProduct(${i})">DELETE</button></td>
                    </tr>
        `;
            }
            
            }
        }

        else{
            for(let i=0;i<dataproduct.length;i++){
                if(dataproduct[i].category.includes(value)){
                table+=`
                    <tr>
                        <td>${i+1}</td>
                        <td>${dataproduct[i].title}</td>
                        <td>${dataproduct[i].price}</td>
                        <td>${dataproduct[i].taxes}</td>
                        <td>${dataproduct[i].ads}</td>
                        <td>${dataproduct[i].discount}</td>
                        <td>${dataproduct[i].total}</td>
                        <td>${dataproduct[i].category}</td>
                        <td><button id="update" onclick="updateProduct(${i})" >UPDATE</button></td>
                        <td><button id="delete" onclick="deleteProduct(${i})">DELETE</button></td>
                    </tr>
        `;
            }
            
            }



        }
    
    
    

        document.getElementById('tbody').innerHTML=table;
    
    
    
    }
    
    // dark mode , light mode 
    let modeBtn = document.getElementById("modeBtn");

modeBtn.onclick = function () {

    document.body.classList.toggle("dark");
    document.body.classList.toggle("white");

    if (document.body.classList.contains("dark")) {
        modeBtn.innerHTML = "☀️";
    } else {
        modeBtn.innerHTML = "🌙";
    }
}



