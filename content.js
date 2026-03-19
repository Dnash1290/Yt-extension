
const removeShorts = () =>{
    const attr = document.querySelectorAll("#contents.ytd-rich-shelf-renderer");
    attr.forEach( ele => ele.remove())

    // check to see if img already exists
    if(document.getElementById("juno-img")) {return}
    console.log(document.querySelectorAll(
        '#rich-shelf-header-container'
    ))
    const shortsElementList = document.querySelectorAll('#rich-shelf-header-container')
    
    shortsElementList.forEach(ele => {
        console.log("shorts container top") 
        const junoimg = document.createElement('img')
        junoimg.id = "juno-img"
        junoimg.src = chrome.runtime.getURL('juno.png')
        junoimg.style.objectFit = "fill"
        junoimg.style.width = "100%";
        junoimg.style.height = "500px";
        ele.appendChild(junoimg)

    console.log("---juno image has been set----")
    })
}

let time = 0
const observer = new MutationObserver(() => {
    const now = Date.now()
    if (now - time < 1260) {return}
    time = now
    console.log("ran for 1 sec")
    removeShorts();    
});

observer.observe(document.body, {
    childList: true,
    subtree: true
});

