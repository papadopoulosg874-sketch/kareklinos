const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');
const newQuoteBtn = document.getElementById('new-quote-btn');
const loading = document.getElementById('loading');

async function fetchQuote() {
  try {
    loading.classList.add('show');
    newQuoteBtn.disabled = true;
    
    quoteText.style.opacity = '0';
    quoteAuthor.style.opacity = '0';
    
    const response = await fetch('/api/quote');
    
    if (!response.ok) {
      throw new Error('Failed to fetch quote');
    }
    
    const data = await response.json();
    
    setTimeout(() => {
      quoteText.textContent = data.content;
      quoteAuthor.textContent = data.author;
      
      quoteText.style.opacity = '1';
      quoteAuthor.style.opacity = '1';
      
      loading.classList.remove('show');
      newQuoteBtn.disabled = false;
    }, 300);
    
  } catch (error) {
    console.error('Error fetching quote:', error);
    quoteText.textContent = 'Failed to load quote. Please try again.';
    quoteAuthor.textContent = '';
    quoteText.style.opacity = '1';
    quoteAuthor.style.opacity = '1';
    loading.classList.remove('show');
    newQuoteBtn.disabled = false;
  }
}

newQuoteBtn.addEventListener('click', fetchQuote);

fetchQuote();
