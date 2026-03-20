const junoImg = (ele) => {
        console.log("shorts container top") 
        const junoimg = document.createElement('img')
        junoimg.id = "juno-img"
        junoimg.src = chrome.runtime.getURL('juno.png')
        junoimg.style.objectFit = "fill"
        junoimg.style.width = "100%";
        junoimg.style.height = "500px";
        ele.appendChild(junoimg)
        console.log("---juno image has been set----")
    }

const removeShortsHome = () =>{
    const attr = document.querySelectorAll("#contents.ytd-rich-shelf-renderer");
    attr.forEach( ele => ele.remove())

    // check to see if img already exists
    if(document.getElementById("juno-img")) {return}
    console.log(document.querySelectorAll(
        '#rich-shelf-header-container'
    ))
    const shortsElementList = document.querySelectorAll('#rich-shelf-header-container')
    shortsElementList.forEach(ele => {junoImg(ele)})
}

const removeShortsSearch = () => {
        document.querySelectorAll('a[href*="/shorts"]').forEach(el => {
            el.remove()
        });

        document.querySelectorAll(".ytSectionHeaderViewModelHost").forEach(container =>{
            console.log(container)
            container.style.border = "solid red 4px"
        })
    
    }

let time = 0
const observer = new MutationObserver(() => {
    const now = Date.now()
    if (now - time < 500) {return}
    time = now
    console.log("ran for 1 sec")
    
    if (window.location.href.includes("/results?search_query")){
        removeShortsSearch()
        return}
        
    removeShortsHome()
});



observer.observe(document.body, {
    childList: true,
    subtree: true
});

