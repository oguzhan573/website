// Shared language, links and QR tools. All QR encoding stays on the visitor's device.
window.smsDesk=(()=>{
 const rows=`request|Teklif iste|Request a quote|Запросить цену|询价|طلب عرض سعر|Demander un devis|Angebot anfordern|Solicitar presupuesto
package|Bu kombinasyon için teklif al|Quote this setup|Цена комплекта|获取组合报价|اطلب عرض سعر لهذه المجموعة|Devis pour cet ensemble|Angebot für diese Auswahl|Cotizar esta selección
quote|Merhaba, aşağıdaki seçimler için fiyat ve uyumluluk bilgisi rica ediyorum.|Hello, please confirm pricing and compatibility for my selection.|Здравствуйте, уточните стоимость и совместимость выбранных позиций.|您好，请确认以下产品的价格和兼容性。|مرحباً، أرجو تأكيد السعر والتوافق لهذه الخيارات.|Bonjour, merci de confirmer le prix et la compatibilité de ma sélection.|Bitte bestätigen Sie Preis und Kompatibilität meiner Auswahl.|Hola, confirmen el precio y la compatibilidad de esta selección.
accessories|Aksesuarlar|Accessories|Принадлежности|配件|الملحقات|Accessoires|Zubehör|Accesorios
none|Yok|None|Нет|无|لا يوجد|Aucun|Keine|Ninguno
share|Paylaş|Share|Поделиться|分享|مشاركة|Partager|Teilen|Compartir
copyLink|Bağlantıyı kopyala|Copy link|Копировать ссылку|复制链接|نسخ الرابط|Copier le lien|Link kopieren|Copiar enlace
copied|Kopyalandı|Copied|Скопировано|已复制|تم النسخ|Copié|Kopiert|Copiado
scan|Telefonda açmak için QR kodunu okutun.|Scan to open on your phone.|Отсканируйте, чтобы открыть на телефоне.|扫码在手机上打开。|امسح الرمز لفتح الرابط على هاتفك.|Scannez pour ouvrir sur votre téléphone.|Zum Öffnen auf dem Handy scannen.|Escanea para abrir en el móvil.
preview|QR kodu ve bağlantı, site yayımlandığında çalışır.|The QR code and link work once the site is published.|Код и ссылка заработают после публикации сайта.|网站发布后二维码和链接才可用。|يعمل الرمز والرابط بعد نشر الموقع.|Le code et le lien fonctionneront après publication.|QR-Code und Link funktionieren nach Veröffentlichung.|El código y el enlace funcionarán al publicar el sitio.
saved|Favorilerim|My favourites|Избранное|我的收藏|المفضلة|Mes favoris|Meine Favoriten|Mis favoritos
save|Favorilere ekle|Add to favourites|В избранное|加入收藏|أضف إلى المفضلة|Ajouter aux favoris|Als Favorit speichern|Añadir a favoritos
remove|Favorilerden çıkar|Remove from favourites|Удалить из избранного|取消收藏|إزالة من المفضلة|Retirer des favoris|Aus Favoriten entfernen|Quitar de favoritos
empty|Katalog oluşturmak için ürün adının yanındaki yıldıza dokunun.|Tap the star by a product name to start your catalogue.|Нажмите звёздочку у названия товара, чтобы создать каталог.|点击产品名称旁的星标即可创建目录。|اضغط على النجمة بجانب المنتج لإنشاء كتالوج.|Touchez l’étoile près du nom pour créer votre catalogue.|Für einen Katalog den Stern neben dem Produktnamen wählen.|Pulsa la estrella junto al nombre para crear tu catálogo.
pdf|PDF kataloğumu indir|Download PDF catalogue|Скачать PDF-каталог|下载 PDF 目录|تحميل كتالوج PDF|Télécharger le catalogue PDF|PDF-Katalog herunterladen|Descargar catálogo PDF
finder|Parça bulucu|Parts finder|Поиск запчастей|配件查询|البحث عن قطع الغيار|Recherche de pièces|Teilesuche|Buscar repuestos
choose|Cihazı seçin|Select a device|Выберите устройство|选择设备|اختر الجهاز|Choisir un appareil|Gerät auswählen|Selecciona un equipo
check|Uyumluluğu sor|Check compatibility|Уточнить совместимость|询问兼容性|اسأل عن التوافق|Vérifier la compatibilité|Kompatibilität anfragen|Consultar compatibilidad
verify|Bu model için doğrulanmış parça kaydı yok. Aşağıdaki grup önerileri için SMSMED’den teyit alın.|No verified match for this model. Ask SMSMED about these related parts.|Для модели нет подтверждённых деталей. Уточните совместимость у SMSMED.|此型号没有已验证的匹配项。请向 SMSMED 确认以下相关配件。|لا توجد قطع مؤكدة لهذا الطراز. يرجى التحقق من القطع المقترحة مع SMSMED.|Aucune correspondance vérifiée pour ce modèle. Consultez SMSMED pour ces pièces.|Keine bestätigte Zuordnung für dieses Modell. Bitte bei SMSMED nachfragen.|No hay piezas verificadas para este modelo. Consulte estas sugerencias con SMSMED.
verified|Doğrulanmış parçalar|Verified parts|Подтверждённые детали|已验证配件|قطع مؤكدة|Pièces vérifiées|Bestätigte Teile|Piezas verificadas
closeUp|Yakından incele|Inspect detail|Крупный план|查看细节|عرض التفاصيل|Voir en détail|Detailansicht|Ver detalle
plant|Üretim süreci|Production process|Процесс производства|生产过程|عملية الإنتاج|Processus de production|Fertigungsablauf|Proceso de producción
pcb|Elektronik kart tasarımı|Circuit board design|Разработка плат|电路板设计|تصميم اللوحات الإلكترونية|Conception des cartes|Leiterplattendesign|Diseño de placas
assembly|Mekanik montaj|Mechanical assembly|Механическая сборка|机械装配|التجميع الميكانيكي|Assemblage mécanique|Mechanische Montage|Montaje mecánico
test|Kalite kontrol|Quality control|Контроль качества|质量控制|مراقبة الجودة|Contrôle qualité|Qualitätskontrolle|Control de calidad
cnc|CNC işleme|CNC machining|Обработка на ЧПУ|数控加工|التشغيل باستخدام CNC|Usinage CNC|CNC-Bearbeitung|Mecanizado CNC
software|Yazılım|Software|Программное обеспечение|软件|البرمجيات|Logiciel|Software|Software
distance|Haritadaki temsili noktaya kuş uçuşu mesafe|Straight-line distance to the illustrative map pin|Расстояние по прямой до условной точки на карте|至地图示意点的直线距离|المسافة المباشرة إلى النقطة التوضيحية على الخريطة|Distance à vol d’oiseau jusqu’au repère indicatif|Luftlinie bis zur beispielhaften Markierung|Distancia en línea recta al punto ilustrativo
noMatch|Bu model için doğrulanmış parça listesi bulunmuyor. Cihaz bilgileriyle birlikte parçayı sorabilirsiniz.|No verified parts list for this model. Ask us about the part you need.|Для модели нет подтверждённого списка. Запросите нужную деталь.|此型号暂无已验证配件清单。请咨询所需配件。|لا توجد قائمة معتمدة لهذا الطراز. استفسر عن القطعة المطلوبة.|Aucune liste vérifiée pour ce modèle. Demandez la pièce souhaitée.|Keine bestätigte Teileliste für dieses Modell. Fragen Sie uns nach dem benötigten Teil.|No hay lista verificada para este modelo. Consulte la pieza que necesita.
cutStep|Metal parça, teknik resimdeki ölçülere göre işlenir.|The metal part is machined to the drawing dimensions.|Деталь обрабатывают по размерам чертежа.|按照图纸尺寸加工金属零件。|تُشغّل القطعة المعدنية حسب أبعاد الرسم.|La pièce est usinée aux dimensions du plan.|Die Bearbeitung folgt den Maßen der Zeichnung.|Se mecaniza la pieza según las medidas del plano.
boardStep|Kontrol kartında bileşenlerin yerleşimi ve devre yolları tasarlanır.|Component placement and traces are designed for the control board.|Проектируются расположение компонентов и дорожки платы.|设计控制板的元件布局及走线。|يُصمّم توزيع المكونات ومسارات لوحة التحكم.|Les composants et les pistes de la carte sont disposés sur le plan.|Bauteile und Leiterbahnen der Steuerplatine werden geplant.|Se diseñan la distribución de componentes y las pistas de la placa.
codeStep|Cihaz yazılımı, kumanda komutlarını hareket mekanizmasına iletir.|Device software relays control commands to the motion system.|Программа передаёт команды пульта механизму движения.|设备软件将控制指令传送给运动机构。|ينقل البرنامج أوامر التحكم إلى آلية الحركة.|Le logiciel transmet les commandes au mécanisme de mouvement.|Die Software übermittelt Steuerbefehle an den Antrieb.|El software envía las órdenes al mecanismo de movimiento.
fitStep|Gövde, hareketli parçalar ve kontrol kartı birleştirilir.|The frame, moving parts and control board are assembled.|Корпус, подвижные элементы и плату соединяют.|将机架、运动部件和控制板组装起来。|يُجمّع الهيكل والأجزاء المتحركة ولوحة التحكم.|Le châssis, les pièces mobiles et la carte sont assemblés.|Gehäuse, bewegliche Teile und Steuerplatine werden montiert.|Se ensamblan el chasis, las piezas móviles y la placa.
finalStep|Ölçüler, mekanik bağlantılar ve kumanda hareketleri kontrol edilir.|Dimensions, mechanical connections and control movements are checked.|Проверяются размеры, соединения и движения по командам пульта.|检查尺寸、机械连接和控制动作。|تُفحص الأبعاد والوصلات الميكانيكية وحركات التحكم.|Les cotes, les fixations et les mouvements commandés sont vérifiés.|Maße, Verbindungen und gesteuerte Bewegungen werden geprüft.|Se comprueban las medidas, las uniones y los movimientos del mando.
market|SMSMED ihracat pazarı|SMSMED export market|Рынок экспорта SMSMED|SMSMED 出口市场|سوق تصدير SMSMED|Marché d’exportation SMSMED|SMSMED-Exportmarkt|Mercado de exportación SMSMED
partner|Uluslararası iş ortaklığı|International partnership|Международное партнёрство|国际合作|شراكة دولية|Partenariat international|Internationale Partnerschaft|Colaboración internacional
distributor|Distribütörlük başvurusu|Distributor application|Заявка дистрибьютора|申请成为经销商|طلب موزع|Devenir distributeur|Vertriebspartner werden|Solicitud de distribución
country|Ülke|Country|Страна|国家|الدولة|Pays|Land|País
firm|Firma|Company|Компания|公司|الشركة|Entreprise|Firma|Empresa
interest|İlgilendiğiniz ürünler|Products of interest|Интересующие товары|意向产品|المنتجات المطلوبة|Produits souhaités|Gewünschte Produkte|Productos de interés
email|E-posta taslağı oluştur|Create email draft|Создать черновик|创建邮件草稿|إنشاء مسودة بريد|Préparer un e-mail|E-Mail-Entwurf erstellen|Preparar correo`;
 const words=Object.fromEntries(rows.split('\n').map(r=>{const [k,...v]=r.split('|');return [k,v]}));
 const t=k=>smsLocale.pick(words[k]);
 const name=i=>smsLocale.pick(items[i].name);
 const local=location.protocol==='file:'||['localhost','127.0.0.1','[::1]'].includes(location.hostname);
 function url(path){
   const u=new URL(path,local?'https://www.smsmedikal.com.tr/':document.baseURI);
   u.searchParams.set('lang',smsLocale.codes[smsLocale.current()]);
   return u;
 }
 const product=i=>url('urun/'+items[i].id+'.html').href;
 const whatsapp=lines=>'https://wa.me/905332351487?text='+encodeURIComponent(lines.join('\n'));
 function modal(title,cls=''){
   const d=document.createElement('dialog');
   d.className='sms-sheet '+cls;d.setAttribute('aria-label',title);
   d.innerHTML='<div class="sheet-top"><strong></strong><button type="button">×</button></div><div class="sheet-body"></div>';
   d.querySelector('strong').textContent=title;
   const close=d.querySelector('button');
   close.setAttribute('aria-label',smsText('close'));close.onclick=()=>d.close();
   document.body.append(d);
   const body=d.lastChild;
   d.onclose=()=>{d.remove();dispatchEvent(new Event('motionchange'))};
   return {body,d,open(){d.showModal();dispatchEvent(new Event('motionchange'))}};
 }
 function qr(link){
   const q=qrcode(0,'M');q.addData(link);q.make();return q;
 }
 function share(title,link){
   const {body,open}=modal(title,'code-sheet');
   body.innerHTML='<div class="qr-frame">'+qr(link).createSvgTag(5,20)+'</div><p>'+t('scan')+'</p><input aria-label="URL" dir="ltr" readonly><button type="button" class="sheet-primary">'+t('copyLink')+'</button>'+(local?'<p>'+t('preview')+'</p>':'');
   const field=body.querySelector('input'),btn=body.querySelector('button');field.value=link;
   field.onclick=()=>field.select();
   btn.onclick=async()=>{
     try{await navigator.clipboard.writeText(link)}
     catch{field.select();if(!document.execCommand('copy'))return}
     btn.textContent=t('copied');
   };
   if(navigator.share){
     const native=document.createElement('button');native.textContent=t('share');
     native.onclick=()=>navigator.share({title,url:link}).catch(()=>{});body.append(native);
   }
   open();
 }
 return {t,name,product,url,whatsapp,modal,qr,share,local};
})();
