const canvas = document.getElementById("canvas")
const ctx = canvas.getContext('2d')
function drawHeart(x, y, size, color) {
  ctx.save()
  ctx.beginPath()
  ctx.fillStyle = color

  ctx.moveTo(x, y)
  ctx.bezierCurveTo(
    x - size / 2, y - size / 2,
    x - size, y + size / 3,
    x, y + size
  )
  ctx.bezierCurveTo(
    x + size, y + size / 3,
    x + size / 2, y - size / 2,
    x, y
  )

  ctx.fill()
  ctx.closePath()
  ctx.restore()
}

let cw = window.innerWidth
let ch = window.innerHeight

canvas.width = cw
canvas.height = ch

let espumaArray = []
let conteoEspuma = 300
let frame = 0


let color = 'rgba(255, 60, 60, 0.7)'

class Espuma {
	constructor(x, y, size, direccionx, direcciony, color) {
		this.x = x
		this.y = y
		this.size = size
		this.direccionx = direccionx
		this.direcciony = direcciony
		this.color = color
	}

	draw() {
  drawHeart(this.x, this.y, this.size, this.color)

  this.x += this.direccionx
  this.y += this.direcciony

  if (this.x + this.size > cw || this.x - this.size < 0) {
    this.direccionx = -this.direccionx
  }

  if (this.y + this.size > ch || this.y - this.size < 0) {
    this.direcciony = -this.direcciony
  }
}
}


let update = () => {

	let x = Math.random() * cw
	let y = Math.random() * ch
	let size = Math.random() * 20
	let direccionx = (Math.random() * .8) - .2
	let direcciony = (Math.random() * .8) - .2
	let color = 'rgb(255, 119, 221)'

	if (espumaArray.length < conteoEspuma) {
		let espuma = new Espuma(x, y, size, direccionx, direcciony, color)
		espuma.draw()
		espumaArray.push(espuma)
	}

	ctx.clearRect(0,0,cw,ch)

	for (let i = 0; i < espumaArray.length; i++) {
		espumaArray[i].draw()
	}

	requestAnimationFrame(update)
	frame++
}

update()

