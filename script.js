const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {
//Add your code here
	let items = document.querySelectorAll(".prices")
	let sum = 0
	for(let i=0;i<items.length;i++)
	{
		sum += Number(items[i].textContent)
	}
	let table = document.querySelector("table")
	let row = document.createElement("tr")
	let cell = document.createElement("td")
	
	cell.textContent = "Total Rs."+ sum

	row.appendChild(cell)

	table.appendChild(row)

};

getSumBtn.addEventListener("click", getSum);

  




