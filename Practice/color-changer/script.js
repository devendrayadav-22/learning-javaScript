const colorBoxs = document.querySelectorAll(".color-box");
// console.log(colorBoxs);

const body = document.querySelector("body");
// console.log(body);

colorBoxs.forEach((box) => {
    // console.log(box);
    box.addEventListener("click", (e) => {
        // console.log(e);
        // console.log(e.target);
        // console.log(e.target.classList);
        // console.log(e.target.classList[1]);
        // console.log(e.target.id);
        // console.log(e.target.innerText);
        // console.log(e.target.textContent);
        

        let presentClass = body.classList[0];
        console.log(presentClass);
        
        let boxClicked = e.target.classList[1];  //produce string


        // -----First working approach ------------------------------
        /*
        switch (boxClicked) {
            case "box1":
                body.classList.remove(presentClass);
                body.classList.add(`${boxClicked}`);
            case "box2":
                body.classList.remove(presentClass);
                body.classList.add(`${boxClicked}`);
            case "box3":
                body.classList.remove(presentClass);
                body.classList.add(`${boxClicked}`);
            case "box4":
                body.classList.remove(presentClass);
                body.classList.add(`${boxClicked}`);
            case "box5":
                body.classList.remove(presentClass);
                body.classList.add(`${boxClicked}`);
        }*/
        
        //-----approach second----  
        /*
        if (presentClass) {
            body.classList.remove(presentClass);
            body.classList.add(boxClicked)
        }
        else {
            body.classList.add(boxClicked);
        }
        */
       
        // ----code optimize----
        if (presentClass) {
             body.classList.remove(presentClass);
        }
        body.classList.add(boxClicked)
    });
    
    
});
