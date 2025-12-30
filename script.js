const buttoncategory = document.querySelectorAll('.item');
const search = document.querySelector('#search');
const list_items = document.querySelector('#emoji-list');
 const displayEmoji = (item) => {
    list_items.innerHTML = '';
    item.forEach((emojis) => {
        const div = document.createElement('div');
        div.classList.add('emoji container');
        const span = document.createElement('span');
        span.classList.add('emoji');
        span.innerHTML = emojis.emoji;
        div.appendChild(span);
        list_items.appendChild(div)
    })

 }
 const filterEmoji = (value) => {
        let filteredData;
        if (value.toLowerCase() === "all") {
            filteredData = emojiList;
        } else {
            filteredData = emojiList.filter(e => {
                if (e.description.toLowerCase().includes(value.toLowerCase())) {
                    return true;
                }
                if (e.aliases.some(alias => alias.toLowerCase().includes(value.toLowerCase()))) {
                    return true;
                }
                if (e.tags.some(tag => tag.toLowerCase().includes(value.toLowerCase()))) {
                    return true;
                }
                return false;
            });
        }
        displayEmoji(filteredData);
    };

    
    searchInput.addEventListener('input', (event) => {
        filterEmoji(event.target.value);
    });

 buttoncategory.forEach((button) => {
    button.addEventListener('click', () => {
        const category = button.innerText.toLowerCase();
    })
 })
 displayEmoji(emojiList);