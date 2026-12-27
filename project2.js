const qrformelt=document.getElementById("qrform");
const qrimage=document.getElementById("qrimage");
const qrcontainer=document.getElementById("qrcontainer");
const qrinputtext=document.getElementById("qrinputtext");
const generatebtn=document.getElementById("generatebtn");

//function to generate QR code
const renderqrcode=(url)=>{
    if(!url) return ;

    generatebtn.innerText="Generating QR Code.......";
    qrimage.src = url;

    // const onImageLoad = () =>{
    //     const interval = setInterval(()=>{
    //         qrcontainer.classList.add("show");
    //         clearInterval(interval);
    //         generatebtn.innerText="Generte QR Code";
    //     },500);
    // };
    // qrimage.addEventListener('load',onImageLoad);

};

// display QR code after loading 
qrimage.addEventListener("load",()=>{
    setTimeout(()=>{
        qrcontainer.classList.add("show");
        generatebtn.innerText="Generate QR Code";
    },500);
});

// handle form submission 
qrformelt.addEventListener('submit',(e)=>{
    e.preventDefault();

    const formData= new FormData(qrformelt);
    const text= formData.get("qrtext");

    // const uniqueId = crypto.randomUUID();

    //  const data = `${text}-${uniqueId}`;

    //check wheather input is empty
    if(!text || !text.trim()){
        alert("please fill the input field!");
        qrinputtext.focus();
        return ;
    }

    //keep orginal text or profile url
    const data= text.trim();

    // generate QR Code
    const qrcodeurl=` https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(data)}`;

    renderqrcode(qrcodeurl)
});


//hide QR code when input is cleared 
qrinputtext.addEventListener('keyup',(e)=>{

    if(!qrinputtext.value.trim()){
         qrcontainer.classList.remove("show")
    }
});
