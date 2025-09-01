document.addEventListener('DOMContentLoaded', function() {
    
            document.getElementById('submit-btn').addEventListener('click', showConfirmationPopup);
            document.getElementById('cancel-form-btn').addEventListener('click', showCancellationPopup);
            document.getElementById('cancel-btn').addEventListener('click', showCancellationPopup);
            

            document.getElementById('popup-cancel-btn').addEventListener('click', function() {
                closePopup('confirmation-popup');
            });
            
            document.getElementById('popup-confirm-btn').addEventListener('click', submitForm);
            
            document.getElementById('success-ok-btn').addEventListener('click', function() {
                closePopup('success-popup');
            });
            
            document.getElementById('cancellation-cancel-btn').addEventListener('click', function() {
                closePopup('cancellation-popup');
            });
            
            document.getElementById('cancellation-confirm-btn').addEventListener('click', cancelForm);
        });
        
        function showConfirmationPopup() {
            const requiredFields = ['firstname', 'lastname', 'email', 'phone', 'dob', 'doctor', 'date', 'time'];
            let isValid = true;
            
            for (const field of requiredFields) {
                const element = document.getElementById(field);
                if (!element.value) {
                    element.style.borderColor = '#f61f34ff';
                    isValid = false;
                } else {
                    element.style.borderColor = '#ced4da';
                }
            }
            
            if (isValid) {
                document.querySelector('#confirmation-popup').style.display = 'flex';
            } 
        }
        
        function submitForm() {

            closePopup('confirmation-popup');
     
            document.querySelector('#confirm-email').textContent = document.querySelector('#email').value;
            

            document.querySelector('#success-popup').style.display = 'flex';
        }
        
        function showCancellationPopup() {
            document.querySelector('#cancellation-popup').style.display = 'flex';
        }
        
        function cancelForm() {

            window.location.href = 'index.html';
        }
        
        function closePopup(popupId) {
            document.querySelector('#' + popupId).style.display = 'none';
        }
