let filters = {
    brightness: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%",
    },
    contrast: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%",
    },
    saturation: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%",
    },
    hueRotation: {
        value: 0,
        min: 0,
        max: 360,
        unit: "deg",
    },
    blur: {
        value: 0,
        min: 0,
        max: 20,
        unit: "px",
    },
    grayscale: {
        value: 0,
        min: 0,
        max: 200,
        unit: "%",
    },
    sepia: {
        value: 0,
        min: 0,
        max: 200,
        unit: "%",
    },
    opacity: {
        value: 100,
        min: 0,
        max: 100,
        unit: "%",
    },
    invert: {
        value: 0,
        min: 0,
        max: 200,
        unit: "%",
    },
}

const filterContainer = document.querySelector(".filters")
const presetsContainer = document.querySelector(".presets")
const imageCanvas = document.querySelector(".image-canvas")
const imgInput = document.querySelector("#image-input")
const canvasCtx = imageCanvas.getContext("2d")
const resetBtn = document.querySelector("#reset-btn")
const downloadBtn = document.querySelector("#download-btn")
let file = null
let image = null

function createFilterElement(name, unit="%", value, min, max){
    const div = document.createElement("div")
    div.classList.add("filter")

    const input = document.createElement("input")
    input.type = "range"
    input.max = max
    input.min = min
    input.value = value
    input.id = name

    const p = document.createElement("p")
    p.innerHTML = name

    div.appendChild(p)
    div.appendChild(input)

    input.addEventListener("input", function(){
        filters[name].value = input.value
        applyFilters()
    })

    return div
}

function createFilters(){
    Object.keys(filters).forEach((key) => {
        const filterElement = createFilterElement(key, filters[key].unit, filters[key].value, filters[key].min, filters[key].max)

        filterContainer.appendChild(filterElement)
    })
}
createFilters()

imgInput.addEventListener("change",(event) =>{
    file = event.target.files[0]
    const imgPlaceholder = document.querySelector(".placeholder")
    imageCanvas.style.display = "block"
    imgPlaceholder.style.display = "none"
    if (!file) return

    const img = new Image()
    img.src = URL.createObjectURL(file)

    img.onload = () =>{
        image = img
        imageCanvas.width = img.width
        imageCanvas.height = img.height
        canvasCtx.drawImage(img, 0, 0)
    }
})

function applyFilters(){

    canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height)

    canvasCtx.filter = `
    brightness(${filters.brightness.value}${filters.brightness.unit})
    contrast(${filters.contrast.value}${filters.contrast.unit})
    saturate(${filters.saturation.value}${filters.saturation.unit})
    hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})
    blur(${filters.blur.value}${filters.blur.unit})
    grayscale(${filters.grayscale.value}${filters.grayscale.unit})
    sepia(${filters.sepia.value}${filters.sepia.unit})
    opacity(${filters.opacity.value}${filters.opacity.unit})
    invert(${filters.invert.value}${filters.invert.unit})
    `                    
    canvasCtx.drawImage(image, 0, 0)
}

resetBtn.addEventListener("click", function(){
    // filters = {
    // brightness: {
    //     value: 100,
    //     min: 0,
    //     max: 200,
    //     unit: "%",
    // },
    // contrast: {
    //     value: 100,
    //     min: 0,
    //     max: 200,
    //     unit: "%",
    // },
    // saturation: {
    //     value: 100,
    //     min: 0,
    //     max: 200,
    //     unit: "%",
    // },
    // hueRotation: {
    //     value: 0,
    //     min: 0,
    //     max: 360,
    //     unit: "deg",
    // },
    // blur: {
    //     value: 0,
    //     min: 0,
    //     max: 200,
    //     unit: "px",
    // },
    // grayscale: {
    //     value: 0,
    //     min: 0,
    //     max: 200,
    //     unit: "%",
    // },
    // sepia: {
    //     value: 0,
    //     min: 0,
    //     max: 200,
    //     unit: "%",
    // },
    // opacity: {
    //     value: 100,
    //     min: 0,
    //     max: 200,
    //     unit: "%",
    // },
    // invert: {
    //     value: 0,
    //     min: 0,
    //     max: 200,
    //     unit: "%",
    // },
    // }
    filters.brightness.value = 100
    filters.contrast.value = 100
    filters.saturation.value = 100
    filters.hueRotation.value = 0
    filters.blur.value = 0
    filters.grayscale.value = 0
    filters.sepia.value = 0
    filters.opacity.value = 100
    filters.invert.value = 0

    applyFilters()

    filterContainer.innerHTML = ""
    createFilters()
})

downloadBtn.addEventListener("click",function(){
    const link = document.createElement("a")
    link.download = "edited-image.jpeg"
    link.href = imageCanvas.toDataURL()
    link.click()
})

const presets = {
    normal: {
        brightness: 100,
        contrast: 100,
        saturation: 100,
        hueRotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0,
    },

    drama: {
        brightness: 110,
        contrast: 150,
        saturation: 130,
        hueRotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 10,
        opacity: 100,
        invert: 0,
    },

    vintage: {
        brightness: 105,
        contrast: 90,
        saturation: 80,
        hueRotation: 10,
        blur: 1,
        grayscale: 10,
        sepia: 40,
        opacity: 100,
        invert: 0,
    },

    oldSchool: {
        brightness: 95,
        contrast: 120,
        saturation: 60,
        hueRotation: 0,
        blur: 1,
        grayscale: 30,
        sepia: 60,
        opacity: 100,
        invert: 0,
    },

    cinematic: {
        brightness: 105,
        contrast: 160,
        saturation: 120,
        hueRotation: -5,
        blur: 0,
        grayscale: 0,
        sepia: 5,
        opacity: 100,
        invert: 0,
    },

    blackWhite: {
        brightness: 110,
        contrast: 140,
        saturation: 0,
        hueRotation: 0,
        blur: 0,
        grayscale: 100,
        sepia: 0,
        opacity: 100,
        invert: 0,
    },

    softGlow: {
        brightness: 115,
        contrast: 90,
        saturation: 110,
        hueRotation: 5,
        blur: 2,
        grayscale: 0,
        sepia: 10,
        opacity: 100,
        invert: 0,
    },

    inverted: {
        brightness: 100,
        contrast: 100,
        saturation: 100,
        hueRotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 100,
    },
}

Object.keys(presets).forEach(presetName => {
    const presetBtn = document.createElement("button")
    presetBtn.classList.add("btn")
    presetBtn.innerText = presetName
    presetsContainer.appendChild(presetBtn)

    presetBtn.addEventListener("click", function(){
        const preset = presets[presetName]
        
        Object.keys(preset).forEach(filterName => {
            filters[filterName].value = preset[filterName]
        })

        applyFilters()
        filterContainer.innerHTML = ""
        createFilters()
    })
});