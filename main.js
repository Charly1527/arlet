        // ─── Sidebar ───
        const menuToggle = document.getElementById('menuToggleBtn');
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('overlay');
        const closeSidebarBtn = document.getElementById('closeSidebarBtn');

        function openSidebar() {
            sidebar.classList.add('open');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
        function closeSidebar() {
            sidebar.classList.remove('open');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
        menuToggle.addEventListener('click', openSidebar);
        closeSidebarBtn.addEventListener('click', closeSidebar);
        overlay.addEventListener('click', closeSidebar);
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && sidebar.classList.contains('open')) closeSidebar();
        });

        // ─── Tab Switching ───
        function switchTab(tabId, fromSidebar = true) {
            document.querySelectorAll('.tab-page').forEach(page => page.classList.remove('active-page'));
            document.getElementById(tabId).classList.add('active-page');
            document.querySelectorAll('.sidebar-tab-button').forEach(btn => {
                btn.classList.remove('active');
                if (btn.getAttribute('data-tab') === tabId) btn.classList.add('active');
            });
            const titles = {
                inicio: ['Halcón Saludable', 'Comprende la importancia de los hábitos saludables, calcula tu IMC y encuentra rutinas de ejercicio y dietas adaptadas a tu condición.'],
                actividad: ['Rutinas de Actividad Física', 'Planes detallados para bajo peso, peso normal, sobrepeso y obesidad. Encuentra la rutina ideal para ti con ejercicios seguros y progresivos.'],
                dietas: ['Planes de Alimentación por IMC', 'Dietas personalizadas para ganar peso, mantenerlo o reducirlo, con menús ejemplificativos, tablas nutricionales y consejos prácticos.'],
                imc: ['Calculadora de IMC', 'Conoce tu índice de masa corporal, consulta la tabla de clasificación de la OMS y descubre qué rutina de actividad física y dieta se recomiendan para ti.']
            };
            document.getElementById('hero-title').innerText = titles[tabId][0];
            document.getElementById('hero-subtitle').innerText = titles[tabId][1];
            if (fromSidebar && sidebar.classList.contains('open')) closeSidebar();
        }
        document.querySelectorAll('.sidebar-tab-button').forEach(btn => {
            btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab'), true));
        });
        if (!document.querySelector('.tab-page.active-page') || document.querySelector('.tab-page.active-page')
            .id !== 'inicio') switchTab('inicio', false);

        // ─── IMC Calculator ───
        const alturaInput = document.getElementById('alturaImc');
        const pesoInput = document.getElementById('pesoImc');
        const calcularBtn = document.getElementById('calcularImcBtn');
        const resetBtn = document.getElementById('resetImcBtn');
        const resultadoDiv = document.getElementById('imcResultadoDisplay');
        const imcValorSpan = document.getElementById('imcValorNum');
        const imcClasificacionSpan = document.getElementById('imcClasificacion');
        const imcRecomendacion = document.getElementById('imcRecomendacion');
        const imcGaugeMarker = document.getElementById('imcGaugeMarker');

        function calcularIMC() {
            const alturaCm = parseFloat(alturaInput.value);
            const pesoKg = parseFloat(pesoInput.value);
            if (isNaN(alturaCm) || isNaN(pesoKg) || alturaCm <= 0 || pesoKg <= 0) {
                alert("Por favor, ingresa valores válidos: altura en cm (mayor a 0) y peso en kg (mayor a 0).");
                return;
            }
            const alturaMetros = alturaCm / 100;
            let imc = pesoKg / (alturaMetros * alturaMetros);
            imc = Math.round(imc * 10) / 10;

            let clasificacion = "";
            let recomendacion = "";
            let gaugePosition = 50; // percent

            if (imc < 18.5) {
                clasificacion = "Bajo peso";
                recomendacion = "Te recomendamos revisar la rutina de fuerza para ganar masa muscular en 'Actividades físicas' y la dieta hipercalórica en 'Dietas'.";
                gaugePosition = 10;
            } else if (imc >= 18.5 && imc <= 24.9) {
                clasificacion = "Peso normal";
                recomendacion = "¡Estás en el rango saludable! Para mantenerlo, consulta la rutina equilibrada en 'Actividades físicas' y la dieta mediterránea en 'Dietas'.";
                gaugePosition = 35;
            } else if (imc >= 25 && imc <= 29.9) {
                clasificacion = "Sobrepeso";
                recomendacion = "Te sugerimos revisar la rutina de bajo impacto en 'Actividades físicas' y la dieta hipocalórica moderada en 'Dietas'. Pequeños cambios producen grandes resultados.";
                gaugePosition = 68;
            } else {
                clasificacion = "Obesidad";
                recomendacion = "Es importante consultar con un médico. Te recomendamos la rutina progresiva de bajo impacto en 'Actividades físicas' y la dieta supervisada en 'Dietas'. No estás solo: busca apoyo profesional para un plan seguro.";
                gaugePosition = 88;
            }

            imcValorSpan.innerText = imc;
            imcClasificacionSpan.innerText = clasificacion;
            imcRecomendacion.innerText = recomendacion;
            imcGaugeMarker.style.left = gaugePosition + "%";
            resultadoDiv.style.display = "block";
        }

        function resetIMC() {
            alturaInput.value = "";
            pesoInput.value = "";
            resultadoDiv.style.display = "none";
        }

        calcularBtn.addEventListener('click', calcularIMC);
        resetBtn.addEventListener('click', resetIMC);
        alturaInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') calcularIMC(); });
        pesoInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') calcularIMC(); });
