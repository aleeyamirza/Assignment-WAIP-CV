document.getElementById('downloadCVBtn').addEventListener('click', function() {
    
    const link = document.createElement('a');
    
    
    link.href = 'assest/Document/ALEEYA_CV.pdf'; 
    link.download = 'ALEEYA_CV.pdf';
    
   
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    
    alert('Your CV download has started!'); 
});