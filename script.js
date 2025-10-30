
const stringInput = document.getElementById('stringInput');
const charInput = document.getElementById('charInput');
const searchBtn = document.getElementById('searchBtn');
const resultDiv = document.getElementById('result');

function customIndexOf(str, searchChar) {
    try {
  
        if (typeof str !== 'string') {
            throw new TypeError('הפרמטר הראשון חייב להיות מחרוזת (string)');
        }

        if (typeof searchChar !== 'string') {
            throw new TypeError('הפרמטר השני חייב להיות מחרוזת (string)');
        }

        if (str.length === 0) {
            throw new Error('המחרוזת לא יכולה להיות ריקה');
        }

        if (searchChar.length === 0) {
            throw new Error('תו החיפוש לא יכול להיות ריק');
        }
 
        if (searchChar.length > 1) {
            throw new Error('ניתן לחפש תו בודד בלבד');
        }
  
        for (let i = 0; i < str.length; i++) {
            if (str[i] === searchChar) {

                return i;
            }
        }
  
        return -1;
        
    } catch (error) {

        console.error('שגיאה:', error.name, '-', error.message);
        throw error; 
    }
}


function handleSearch() {
    try {
  
        const str = stringInput.value;
        const char = charInput.value;
        
        const result = customIndexOf(str, char);

        if (result === -1) {
            resultDiv.className = 'info';
            resultDiv.innerHTML = `
                <p>התו <strong>"${char}"</strong> לא נמצא במחרוזת <strong>"${str}"</strong></p>
                <p>תוצאה: <strong>${result}</strong></p>
            `;
        } else {
            resultDiv.className = 'success';
            resultDiv.innerHTML = `
                <p>✅ התו <strong>"${char}"</strong> נמצא באינדקס <strong>${result}</strong></p>
                <p>במחרוזת: <strong>"${str}"</strong></p>
            `;
        }
        
    } catch (error) {
        resultDiv.className = 'error';
        resultDiv.innerHTML = `
            <p>❌ שגיאה: ${error.message}</p>
            <p>סוג השגיאה: ${error.name}</p>
        `;
    }
}

searchBtn.addEventListener('click', handleSearch);

stringInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
});

charInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
});

console.log('=== דוגמאות שימוש בפונקציית customIndexOf ===');
console.log('customIndexOf("hello", "e"):', customIndexOf("hello", "e"));
console.log('customIndexOf("JavaScript", "a"):', customIndexOf("JavaScript", "a"));
console.log('customIndexOf("שלום עולם", "ע"):', customIndexOf("שלום עולם", "ע"));
console.log('customIndexOf("test", "x"):', customIndexOf("test", "x")); 


try {
    customIndexOf(123, "a"); 
} catch (e) {
    console.log('שגיאה צפויה:', e.message);
}

try {
    customIndexOf("hello", "");
} catch (e) {
    console.log('שגיאה צפויה:', e.message);
}
