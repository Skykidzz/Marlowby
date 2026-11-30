var trans = [0,0,0,0,0]
var inpb = []
var gt = ["", 0]
var thin = [0, 0, 0, 0]
var plan = 0;

function loadPage(p, t) {
	ps = [ss[2], ss[1]]
    for(i = 4; i <  butt.length; i++) {
    butt.splice(i, i+ 1)
    }
    if(t !== 0) {
        if(t == 1) {
            trans = [p,1,1,0,0]
        }
    }else{
        page = p
    }
    if(t == 0) {
    if(page == 0) {
        ps = [ss[2], 1800]
	}
    if(page == 3) {
        inpb.push(createInput(''));
        inpb.push(createInput('', 'password'));
        inpb.push(createInput(''));
        inpb.push(createInput('', 'password'));
        butt.push(new buttons(ss[0] / 2 - (200 * size[0]) / 2, 340,100,35, 1, 0))
        butt.push(new buttons(ss[0] / 2 - (200 * size[0]) / 2, 590,100,35, 1, 1))
    }   

     if(page == 1) {
         ps = [ss[2], 1100]
         //ss[0] / 2 - (500 *size[0] /2)
        butt.push(new buttons(20, 150, 500 * size[0],200, 2, 0))
        butt.push(new buttons(20, 370, 500 * size[0],220, 2, 1))
        butt.push(new buttons(20, 610, 500 * size[0],200, 2, 2))
        butt.push(new buttons(20, 830, 500 * size[0],240, 2, 3))
    }   
    if(page == 4) {
        butt.push(new buttons(20, ss[1] - 60 * size[0],100,35, 1, 2))
    }
}
}

function Page() {
     push()
        fill(131, 0, 240, 255 - window.pageYOffset * size[0] * 3)
        stroke(0, 255 - window.pageYOffset * size[0] * 3)
       
    pop()
    if(page == 0) {
        fill(255)
        push()
        noStroke()
        fill(cosc[3])
        image(img[6], 0, 500 * size[0], (ss[0] / 3), (ss[0] / 3))
        rect(0, 500 * size[0] + (ss[0] / 4), (ss[0] / 3), (ss[0] / 3) - (ss[0] / 4))
        push()
        fill(cosc[4])
        push()
        textSize(120 * size[0])
        textFont(fonts[1])
        text("Marlowby®", ss[0] / 2 - textWidth("Marlowby®") / 2, 325 * size[0])
        pop()
        textSize(25 * size[0])
        textFont(fonts[1])
        text("New York - ", 10 * size[0], 525 * size[0] + (ss[0] / 4))
        textSize(18 * size[0])
        textWrap(WORD)
        text("Explore the great city of New York! Featuring items from local shops all across the city! You can expect to get a lot ", 10 * size[0], 545 * size[0] + (ss[0] / 4), (ss[0] / 3), (ss[0] / 3) - (ss[0] / 4))
        pop()
        image(img[3], ((ss[0] / 3) * 1 ), 500 * size[0], (ss[0] / 3), (ss[0] / 3))
        rect(((ss[0] / 3) * 1), 500 * size[0] + (ss[0] / 4), (ss[0] / 3), (ss[0] / 3) - (ss[0] / 4))
        push()
        fill(cosc[4])
        textSize(25 * size[0])
        textFont(fonts[1])
        text("Florida - ", ((ss[0] / 3) * 1) + 10 * size[0], 525 * size[0] + (ss[0] / 4))
        textSize(18 * size[0])
        textWrap(WORD)
        text("Orlando is one of the biggest tourist destinations in the U.S. There will be a lot of local tropical products from this city.", ((ss[0] / 3) * 1) + 10 * size[0], 545 * size[0] + (ss[0] / 4), (ss[0] / 3), (ss[0] / 3) - (ss[0] / 4))
        pop()
        image(img[5],  ((ss[0] / 3) * 2), 500 * size[0], (ss[0] / 3), (ss[0] / 3))
        rect(((ss[0] / 3) * 2), 500 * size[0] + (ss[0] / 4), (ss[0] / 3), (ss[0] / 3) - (ss[0] / 4))
        push()
        fill(cosc[4])
        textSize(25 * size[0])
        textFont(fonts[1])
        text("Washington - ", ((ss[0] / 3) * 2 ) + 10 * size[0], 525 * size[0] + (ss[0] / 4))
        textSize(18 * size[0])
        textWrap(WORD)
        text("Welcome to Seattle, the heart of Washington. Most local products come from the historic Pike’s Place Market, located right in Seattle.", ((ss[0] / 3) * 2) + 10 * size[0], 545 * size[0] + (ss[0] / 4), (ss[0] / 3), (ss[0] / 3) - (ss[0] / 4))
        pop()
        fill(cosc[2])
        rect(590  * size[0], 1060 * size[0] + (500 / 2 - 320 / 2) * size[0], (ss[0] - 620 * size[0]), 320  * size[0])
        rect(10  * size[0], 1060 * size[0], 500  * size[0], 500  * size[0])
        pop()
        push()
        noStroke()
        fill(cosc[1])
        rect(600  * size[0], 1050 * size[0] + (500 / 2 - 320 / 2) * size[0], (ss[0] - 620 * size[0]), 320  * size[0])
        rect(20  * size[0], 1050 * size[0], 500  * size[0], 500  * size[0])
        image(img[0], 70  * size[0], 1100 * size[0], 400  * size[0], 400  * size[0])
        pop()
        push()
        fill(255)
        strokeWeight(3 * size[0])
        stroke(0)
        textWrap(WORD);
        textSize(36 * size[0])
        text("Our Mission:",620  * size[0], 1040 * size[0] + (500 / 2 - 250 / 2) * size[0], (ss[0] - 630 * size[0]), 250  * size[0])
        textSize(24 * size[0])
        text("Every month, we will send out some of the best local products from cities all across the U.S right to your doorstep. Experience the cultures first hand through our curated boxes. Subscribe today and begin your journey throughout all of the different businesses.", 620  * size[0], 1100 * size[0] + (500 / 2 - 250 / 2) * size[0], (ss[0] - 630 * size[0]), 250  * size[0])
        pop()
    }
    if(page == 4) {
        push()
        fill(cosc[4])
        textFont(fonts[1])
        textSize(70 * size[0])
        rect(20, 180, textWidth(li[2][0]), 2)
        text(li[2][0], 20, 170)
        //print(li)
        pop()
        push()
        if(plan == 0) {
        fill(cosc[4])
        textSize(20 * size[0])
        text("Your Currently Not Subscribed To Any of Our Plans.", 20, 230)
        }
        if(plan == 1) {
        fill(cosc[4])
        textSize(20 * size[0])
        text("Entry Box: \n \n $15 a Month \n Includes some small products to experience and support different small businesses. \n \n • Products you could find in this box: \n Local candy, small branded products (Fridge magnets, stickers), Local Souvenirs, etc", 20 * size[0], 230 * size[0])
        }
        if(plan == 2) {
        fill(cosc[4])
        textSize(20 * size[0])
        textWrap(WORD)
        text("Discovery Box: \n \n $30 a Month \n \n Products that you could find in this box: Historical information, non-perishable food, creative projects, medicinal herbs, small tools and gadgets, etc (Also includes products from previous box)", 20 * size[0], 230 * size[0], 600 * size[0])
        }
        if(plan == 3) {
        fill(cosc[4])
        textSize(20 * size[0])
        text("Exploration Box: \n \n $50 a Month \n \n  Products you could find in this box: Articles of clothing, electronics, wooden carvings, custom salves and ointments, etc (Also includes products from previous box)", 20 * size[0], 230 * size[0], 600 * size[0])
        }
        if(plan == 4) {
        fill(cosc[4])
        textSize(20 * size[0])
        text("Adventure Box: \n \n $60 a Month \n \n Products you could find in this box: Personalized products, tools, small appliances and electronics, etc (Also includes products from previous box)", 20 * size[0], 230 * size[0], 600  * size[0])
        }
        pop()
    }
    if(page == 3) {
        push()
        fill(cosc[4])
        textSize(50 * size[0])
        textFont(fonts[1])
        text("Login:", (ss[0] / 2 - textWidth("Login:") / 2),200 * size[0])
        rect((ss[0] / 2 - 250 * size[0] / 2),220 * size[0], 250 * size[0], 1 * size[0])
        textSize(20 * size[0])
        text("Username:", (ss[0] / 2 - (200 * size[0]) / 2),255 * size[0])
        text("Password:", (ss[0] / 2 - (200 * size[0]) / 2), 305 * size[0])
        text("Username:", (ss[0] / 2 - (200 * size[0]) / 2),505 * size[0])
        text("Password:", (ss[0] / 2 - (200 * size[0]) / 2), 555 * size[0])
        if(gt[1] > 0 && gt[1] < 75) {
            gt[1]++;
        }else{
            gt[1] = 0;
            gt[0] = ""
        }
         if(gt[3] > 0 && gt[3] < 75) {
            gt[3]++;
        }else{
            gt[3] = 0;
            gt[2] = ""
        }
        text(gt[2], (ss[0] / 2 - (200 * size[0]) / 2), 395 * size[0])
        text(gt[0], (ss[0] / 2 - (200 * size[0]) / 2), 655 * size[0])
         if(inpb.length > 0) {
        inpb[0].position((ss[0] / 2 - (200 * size[0]) / 2), 260 * size[0]);
        inpb[1].position((ss[0] / 2 - (200 * size[0]) / 2), 310 * size[0]);
        inpb[2].position((ss[0] / 2 - (200 * size[0]) / 2), 510 * size[0]);
        inpb[3].position((ss[0] / 2 - (200 * size[0]) / 2), 560 * size[0]);
        inpb[0].size(200 * size[0], 15 * size[0]);
        inpb[1].size(200 * size[0], 15 * size[0]);
        inpb[2].size(200 * size[0], 15 * size[0]);
        inpb[3].size(200 * size[0], 15 * size[0]);
         }
         fill(cosc[4])
        textSize(50 * size[0])
        textFont(fonts[1])
          text("Sign Up:", (ss[0] / 2 - textWidth("Sign Up:") / 2),440 * size[0])
          rect((ss[0] / 2 - 250 * size[0] / 2),460 * size[0], 250 * size[0], 1 * size[0])
         if(li[0] == 1 && thin[0] == 0) {
            loadPage(4, 1)
            plan = li[2][2]
            thin[0] = 1
         }
          pop() 
    }
}

function Trans() {
    if(trans[4] == 0 && trans[3] > 2 && trans[3] < 200) {
    for(var i = 0; i < inpb.length; i++) {
    inpb[i].remove()
    }
    inpb = []
}
    if(trans[1] == 1) {
        if(trans[2] == 1) {
            if(trans[4] == 0) {
            trans[3] -= ((trans[3] - 255) * delh) / 2.5
        if(trans[3] > 254) {
           loadPage(trans[0], 0)
           if(lodp == 3) {
            li = [0]
            gt = ["", 0]
            thin[0] = 0
            lodp = 0
           }
           resizeCanvas(ps[0] * size[1], ps[1] * size[0])
            trans[4] = 1
        }
    }else{
        if(trans[3] < 2) {
        trans = [0,0,0,0,0]
        }
    trans[3] -= ((trans[3] - 0) * delh) / 3
    }
    }
    }
    fill(0,0,0,trans[3])
    rect(0,0,ss[2], ss[3])
}
