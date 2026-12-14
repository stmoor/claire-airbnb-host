// ===== FILL: scheduled messages, in doc order. id 'mN' = doc heading "N." Empty text = grayed placeholder. =====
// ev: Airbnb event as in its Portuguese UI. att: Airbnb's exact Portuguese attachment names, comma-separated, or 'Nenhum'.
const EVENT_ORDER=['Reserva confirmada','Check-in','Check-out'];
const MSGS=[
{id:'m1',t:'1. Confirmação de reserva',ev:'Reserva confirmada',when:'5 minutos depois',hr:'',att:'Nenhum',text:``},
{id:'m2',t:'2. Antes do check-in',ev:'Check-in',when:'2 dias antes',hr:'10:00',att:'Métodos de check-in, Regras da casa, Manual da casa',text:``},
{id:'m3',t:'3. Após a primeira noite',ev:'Check-in',when:'1 dia depois',hr:'10:00',att:'Regras da casa, Manual da casa',text:``},
{id:'m4',t:'4. Instruções de checkout',ev:'Check-out',when:'1 dia antes',hr:'18:00',att:'Instruções de checkout',text:``},
{id:'m5',t:'5. Antes do check-out',ev:'Check-out',when:'No dia',hr:'09:00',att:'Nenhum',text:``},
{id:'m6',t:'6. Após a saída',ev:'Check-out',when:'1 hora depois',hr:'',att:'Nenhum',text:``}
];
