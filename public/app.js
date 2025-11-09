
document.addEventListener('DOMContentLoaded', () => {
    // Dark Mode Auto-detection
    const html = document.querySelector('html');
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        html.classList.add('dark');
    }

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
        if (e.matches) {
            html.classList.add('dark');
        } else {
            html.classList.remove('dark');
        }
    });

    // QR Code Modal
    const qrModal = document.getElementById('qr-modal');
    const qrCodeImg = document.getElementById('qr-code-img');
    const closeModalButton = document.getElementById('close-modal');

    const openModal = (qrCode) => {
        qrCodeImg.src = qrCode;
        qrModal.classList.remove('hidden');
    };

    const closeModal = () => {
        qrModal.classList.add('hidden');
    };

    closeModalButton.addEventListener('click', closeModal);

    // QR Code Generation
    const generateQrButton = document.querySelector('button.bg-primary');
    generateQrButton.addEventListener('click', async () => {
        const guestNameInput = document.querySelector('input[placeholder="Enter guest\'s full name"]');
        const roomNumberInput = document.querySelector('input[placeholder="Enter room number"]');
        const guestName = guestNameInput.value;
        const roomNumber = roomNumberInput.value;

        if (guestName && roomNumber) {
            try {
                const response = await fetch('/valet-requests', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ guestName, roomNumber }),
                });

                if (response.ok) {
                    const newRequest = await response.json();
                    console.log('New valet request created:', newRequest);
                    openModal(newRequest.qrCode);
                    guestNameInput.value = '';
                    roomNumberInput.value = '';
                } else {
                    console.error('Failed to create new valet request');
                }
            } catch (error) {
                console.error('Error:', error);
            }
        } else {
            alert('Please enter both guest name and room number.');
        }
    });

    // Socket.io integration
    const socket = io();
    const activityTableBody = document.querySelector('tbody');

    const addRequestToTable = (data) => {
        const newRow = document.createElement('tr');
        newRow.className = 'hover:bg-background-light dark:hover:bg-background-dark transition-colors';
        newRow.innerHTML = `
            <td class="whitespace-nowrap px-6 py-4 text-sm font-medium text-text-light-primary dark:text-dark-primary">${data.guestName}</td>
            <td class="whitespace-nowrap px-6 py-4 text-sm text-text-light-secondary dark:text-dark-secondary">${data.roomNumber}</td>
            <td class="whitespace-nowrap px-6 py-4 text-sm text-text-light-secondary dark:text-dark-secondary">${new Date(data.timestamp).toLocaleTimeString()}</td>
            <td class="whitespace-nowrap px-6 py-4">
                <span class="inline-flex items-center rounded-full bg-status-blue/10 px-3 py-1 text-xs font-semibold text-status-blue">${data.status}</span>
            </td>
            <td class="whitespace-nowrap px-6 py-4 text-right">
                <button class="p-2 text-text-light-secondary dark:text-dark-secondary hover:text-primary transition-colors qr-code-button" data-qr-code="${data.qrCode}">
                    <span class="material-symbols-outlined text-xl">qr_code_2</span>
                </button>
            </td>
        `;
        activityTableBody.appendChild(newRow);

        newRow.querySelector('.qr-code-button').addEventListener('click', (e) => {
            const qrCode = e.currentTarget.dataset.qrCode;
            openModal(qrCode);
        });
    }

    socket.on('newValetRequest', (data) => {
        addRequestToTable(data)
    });

    // Initial Data Load
    const fetchInitialData = async () => {
        try {
            const response = await fetch('/valet-requests');
            if (response.ok) {
                const requests = await response.json();
                activityTableBody.innerHTML = ''; // Clear existing rows
                requests.forEach(addRequestToTable);
            } else {
                console.error('Failed to fetch initial data');
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    fetchInitialData();
});
