
const response = await fetch('/data.json')
const items = await response.json()

document.querySelector('#summary').textContent =
  `มีอุปกรณ์ ${items.length} รายการ`

// CP5: แสดงรายการอุปกรณ์พร้อมสถานะ
const equipmentList = document.querySelector('#equipment-list')

items.forEach((item) => {
  const listItem = document.createElement('li')
  listItem.textContent =
    `${item.name} - ${item.available ? 'ว่าง' : 'ถูกยืม'}`

  equipmentList.append(listItem)
})
