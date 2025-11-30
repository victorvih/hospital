
        let currentTicketNumber = 0;
        let nextTicketNumber = 1;

        function formatTicket(num) {
            return num.toString().padStart(3, '0');
        }

        function proximoTicket() {
            currentTicketNumber = nextTicketNumber;
            nextTicketNumber++;
            
            document.getElementById('currentTicket').textContent = formatTicket(currentTicketNumber);
            document.getElementById('nextTicket').textContent = formatTicket(nextTicketNumber);
            
            const statusEl = document.getElementById('status');
            statusEl.textContent = "Chamando ticket" +formatTicketcurrentTicketNumber;
            statusEl.className = 'status next';
            
            // Efeito sonoro opcional (pode adicionar arquivo de áudio)
            playCallSound();
        }

        function reiniciarFila() {
            currentTicketNumber = 0;
            nextTicketNumber = 1;
            
            document.getElementById('currentTicket').textContent = formatTicket(currentTicketNumber);
            document.getElementById('nextTicket').textContent = formatTicket(nextTicketNumber);
            
            const statusEl = document.getElementById('status');
            statusEl.textContent = 'Fila reiniciada com sucesso!';
            statusEl.className = 'status reset';
        }

        function playCallSound() {
            // Som opcional para chamada de ticket
            // const audio = new Audio('call-sound.mp3');
            // audio.play().catch(() => {});
            console.log('🔔 Chamando ticket!');
        }

        // Inicialização
        document.addEventListener('DOMContentLoaded', function() {
            document.getElementById('currentTicket').textContent = formatTicket(currentTicketNumber);
            document.getElementById('nextTicket').textContent = formatTicket(nextTicketNumber);
        });
