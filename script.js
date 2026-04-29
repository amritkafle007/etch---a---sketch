const container = document.querySelector(".container")
let gridOrder = 16 ;
let gridNumbers = gridOrder*gridOrder

function randomNumber()
{
   return Math.floor(Math.random() * 256 )
}


function newGrid()
{
  gridOrder = prompt("Enter order of grids (MAX :100")

  if (gridOrder > 100)
  {
    alert("Please Enter the value below 100");
    return ;
  }

  else{
    gridNumbers = gridOrder*gridOrder ;
  }
  deleteGrid()
  createGrid()
}

function createGrid()
{

  for( i = 1 ; i <= gridNumbers ; i ++)
    {
      const grid = document.createElement("div")
      grid.classList.add("grids")
      grid.style.width = `${560 / gridOrder}px`;
      grid.style.height = `${560 / gridOrder}px`;
      container.append(grid)
    }
    
    const grids = document.querySelectorAll(".grids")
    
    grids.forEach((grid)=>{

      let initialOpacity= 0.1;
      grid.addEventListener("mouseenter",()=>{
           

              grid.style.backgroundColor = `rgb( ${randomNumber()},
              ${randomNumber()} , 
              ${randomNumber()})`
              
              grid.style.opacity = `${initialOpacity}`
              initialOpacity+= 0.1 ;
            
     })
})
    
  }

function deleteGrid()
{
  document.querySelectorAll(".grids").forEach((gridd)=>{
    gridd.remove()
  })
}

function reset()
{
  document.querySelectorAll(".grids").forEach((grid)=>
  {
    grid.style.backgroundColor = 'antiquewhite'
    grid.style.opacity = `1`
  })
}

createGrid()
