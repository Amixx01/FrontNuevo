import React, { useEffect, useRef, useState } from 'react';
import { embedDashboard } from "@superset-ui/embedded-sdk";

export const SupersetDashboard = ({ laravelToken }) => {
    
    const [errorMsg, setErrorMsg] = useState(null);
    const dashboardRef = useRef(null); 
    
    // CONSTANTES
    const DASHBOARD_ID = "cb772f81-01eb-4444-990f-f4ce7c6e37ee"; 
    const SUPERSET_DOMAIN = "http://localhost:8088";
    const LARAVEL_ENDPOINT = "http://localhost:8000/api/superset/token";
    
    useEffect(() => {
        if (!laravelToken || !dashboardRef.current) return;
       

        const fetchGuestToken = async () => {
                console.log("🔄 SDK solicitando token a Laravel...");
            try {
                const response = await fetch(LARAVEL_ENDPOINT, { 
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${laravelToken}`,
                        'Accept': 'application/json'

                    }
                    
                });
            
                if (!response.ok) {
                    const errorText = await response.text();
                    console.error("❌ Error Laravel:", response.status, errorText);
                    throw new Error(`Error ${response.status}: No se pudo obtener el token`);
                }

                const data = await response.json();
                return data.guestToken; 
            } catch (error) {
                console.error("Error en fetchGuestToken:", error);
                throw error; 
            }
            
        };

        const mountDashboard = async () => {
            try {
                setErrorMsg(null);
                
                await embedDashboard({
                    id: DASHBOARD_ID,
                    supersetDomain: SUPERSET_DOMAIN,
                    mountPoint: dashboardRef.current,
                    fetchGuestToken: fetchGuestToken,
                    dashboardUiConfig: {
                        hideTitle: true,
                        hideChartControls: true, 
                        hideTab: true,
                        filters: {
                            visible: true,
                            expanded: true // Probamos 'true' para ver si ayuda al layout, puedes cambiar a false luego
                        }
                    },
                });
            } catch (error) {
                console.error("Error al incrustar el dashboard:", error);
                setErrorMsg(error.message);
            }
        };

        mountDashboard();

    }, [laravelToken]); 

    return (
        // Quitamos padding y márgenes del contenedor padre para aprovechar todo el espacio
        <div style={{ margin: 0, padding: 0, width: '100%', height: '100%', overflow: 'auto' }}>
            
            <style>
                {`
                    /* 2. FORZAR RELATIVIDAD en el contenedor principal */
                    .superset-container {
                        /* Debe tomar el 100% del espacio vertical disponible, pero el 
                           '100%' solo funciona si los padres (MainContentArea) tienen altura definida. */
                        width: 100% !important;  
                        height: 100% !important; /* Ahora es 100% del padre */
                        min-height: 800px; /* *CRÍTICO:* Aseguramos una altura mínima para que se renderice. */
                        display: flex;
                        flex-direction: column;
                    }

                    /* Forzar al iframe a estirarse */
                    .superset-container iframe {
                        width: 100% !important;
                        height: 100% !important;
                        border: none !important;
                        flex-grow: 1; /* Permite que ocupe todo el espacio sobrante */
                    }
                    
                    /* ELIMINAR LOS ESTILOS DE body, html del componente, no son necesarios aquí. */
                `}
            </style>
            
            {errorMsg && (
                <div style={{ 
                    position: 'absolute', 
                    top: '20px', 
                    left: '50%', 
                    transform: 'translateX(-50%)',
                    zIndex: 1000,
                    color: '#721c24', 
                    padding: '15px', 
                    backgroundColor: '#f8d7da', 
                    borderRadius: '4px', 
                    border: '1px solid #f5c6cb' 
                }}>
                    <strong>Error:</strong> {errorMsg}
                </div>
            )}

            <div 
                ref={dashboardRef} 
                className="superset-container"
                // Ya no necesitamos estilos en línea aquí porque los pusimos en el <style> con !important
            >
            </div>
        </div>
    );
};