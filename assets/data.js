/* Service catalogue. Every text is [ar, en, fr].
   Each sub-section becomes one scene of the service's animated lesson. */
window.NOVA_MODULES = [
 {id:'pos',icon:'🛒',color:'#00A09D',name:['نقطة البيع','Point of Sale','Point de vente'],tag:['بيع سريع بالباركود أو اللمس','Fast barcode and touch selling','Vente rapide par code-barres ou tactile'],subs:[
  ['pos',['شاشة البيع','Sales screen','Écran de vente'],['اضغط على المنتج أو امسح الباركود فيدخل السلة فوراً.','Tap a product or scan its barcode and it lands in the cart.','Touchez un produit ou scannez son code : il va au panier.']],
  ['cash',['الدفع والباقي','Payment and change','Paiement et monnaie'],['أدخل المبلغ المستلم ويُحسب الباقي تلقائياً، نقداً أو مختلطاً أو آجلاً.','Enter the amount received; change is computed for cash, split or credit sales.','Saisissez le montant reçu : la monnaie est calculée (espèces, mixte, crédit).']],
  ['doc',['طباعة الفاتورة','Receipt printing','Impression du reçu'],['اطبع وصلاً حرارياً أو فاتورة A4 بنقرة واحدة.','Print a thermal receipt or an A4 invoice in one click.','Imprimez un ticket thermique ou une facture A4 en un clic.']],
  ['table',['المرتجعات','Returns','Retours'],['أرجع صنفاً من الفاتورة فيعود إلى المخزون ويُضبط الصندوق.','Return a line from an invoice; stock and cash adjust.','Retournez un article : stock et caisse s’ajustent.']]]},
 {id:'inventory',icon:'📦',color:'#714B67',name:['المنتجات والمخازن','Products & Warehouses','Produits et entrepôts'],tag:['اعرف ما لديك وأين','Know what you have and where','Sachez quoi, et où'],subs:[
  ['table',['بطاقة المنتج','Product card','Fiche produit'],['سجّل الاسم والسعر والتكلفة والباركود مرة واحدة.','Record name, price, cost and barcode once.','Nom, prix, coût et code-barres saisis une fois.']],
  ['alert',['الدفعات والصلاحية','Batches & expiry','Lots et péremption'],['تنبيه قبل انتهاء الصلاحية حتى لا تخسر البضاعة.','Get warned before goods expire.','Alerte avant la péremption.']],
  ['map',['مخطط المستودع ثلاثي الأبعاد','3D warehouse layout','Plan d’entrepôt 3D'],['ارسم الرفوف وابحث عن أي سلعة فيضيء رفها ويتلون حسب امتلائه.','Draw racks, search any item and its rack lights up, coloured by how full it is.','Dessinez les rayonnages : la recherche allume le bon rayon, coloré selon son remplissage.']],
  ['table',['الجرد','Stock audit','Inventaire'],['امسح الأصناف وقارن الموجود بالمسجل فيظهر الفرق.','Scan items and compare counted against recorded.','Scannez et comparez le réel au théorique.']]]},
 {id:'smartstock',icon:'🧠',color:'#0ea5e9',name:['المخزون الذكي','Smart Stock','Stock intelligent'],tag:['تنبؤ الطلب وأوامر الشراء','Demand forecasting and purchase orders','Prévision et commandes'],subs:[
  ['chart',['تنبؤ الطلب','Demand forecast','Prévision de la demande'],['يقدّر البرنامج ما ستحتاجه من سجل مبيعاتك.','Estimates what you will need from your sales history.','Estime vos besoins à partir des ventes.']],
  ['doc',['أوامر الشراء','Purchase orders','Bons de commande'],['حوّل الاقتراح إلى أمر شراء جاهز للمورد.','Turn a suggestion into a ready purchase order.','Transformez une suggestion en bon de commande.']],
  ['table',['الأرقام التسلسلية','Serial numbers','Numéros de série'],['تتبّع كل قطعة برقمها من الشراء إلى البيع.','Track each unit from purchase to sale.','Suivez chaque unité de l’achat à la vente.']],
  ['cards',['حزم المنتجات','Product bundles','Lots de produits'],['اجمع أصنافاً في حزمة تباع بسعر واحد.','Group items into a bundle sold at one price.','Regroupez des articles à prix unique.']],
  ['chart',['تحليل باريتو والكمية الاقتصادية','ABC analysis & EOQ','Analyse ABC et QEC'],['اعرف السلع الأهم قيمة وكم تطلب في كل مرة بأقل تكلفة.','See which items matter most and how much to order at the lowest cost.','Repérez les articles clés et la quantité de commande la moins coûteuse.']]]},
 {id:'sales',icon:'🧾',color:'#8b5cf6',name:['المبيعات والزبائن','Sales & Customers','Ventes et clients'],tag:['فواتير وزبائن وجهات اتصال','Invoices, customers and contacts','Factures, clients et contacts'],subs:[
  ['doc',['الفواتير','Invoices','Factures'],['كل فواتيرك في مكان واحد مع البحث والطباعة.','All invoices in one place, searchable and printable.','Toutes vos factures, consultables et imprimables.']],
  ['table',['الزبائن','Customers','Clients'],['سجل كل زبون ومشترياته وما عليه.','Each customer’s purchases and balance.','Achats et solde de chaque client.']],
  ['cards',['دليل جهات الاتصال','Contacts directory','Annuaire'],['زبائن وموردون وشركاء في دليل موحد.','Customers, suppliers and partners in one directory.','Clients, fournisseurs et partenaires réunis.']],
  ['phone',['طلبات المسوقين','Field sales orders','Commandes commerciales'],['المسوق يرسل الطلب من الميدان وأنت تعتمده.','Reps send orders from the field; you approve them.','Le commercial envoie, vous validez.']]]},
 {id:'crm',icon:'🤝',color:'#ec4899',name:['إدارة علاقات العملاء CRM','CRM','CRM'],tag:['من العميل المحتمل إلى الصفقة','From lead to closed deal','Du prospect à la vente'],isNew:true,subs:[
  ['chart',['لوحة CRM','CRM dashboard','Tableau CRM'],['نظرة واحدة على العملاء والصفقات والمهام.','Customers, deals and tasks at a glance.','Clients, affaires et tâches en un coup d’œil.']],
  ['cards',['الشركات وجهات الاتصال','Companies & contacts','Sociétés et contacts'],['ملف كامل لكل شركة والأشخاص داخلها.','A full profile for each company and its people.','Fiche complète par société et interlocuteurs.']],
  ['table',['العملاء المحتملون','Leads','Prospects'],['سجّل المهتمين ولا تنس متابعة أحد.','Capture interest and never miss a follow-up.','Captez les prospects et relancez.']],
  ['kanban',['مسار المبيعات','Sales pipeline','Pipeline'],['اسحب الصفقة من مرحلة إلى أخرى حتى الإغلاق.','Drag a deal across stages until it closes.','Faites glisser l’affaire jusqu’à la signature.']],
  ['doc',['عروض الأسعار','Quotations','Devis'],['أنشئ عرض سعر احترافياً وأرسله.','Create a professional quote and send it.','Créez et envoyez un devis soigné.']],
  ['calendar',['المهام والتقويم','Tasks & calendar','Tâches et agenda'],['مواعيد ومكالمات ومهام لكل موظف.','Meetings, calls and tasks per person.','Rendez-vous, appels et tâches.']],
  ['chat',['مركز الاتصالات','Communication hub','Centre de communication'],['رسائل العملاء مع قوالب جاهزة باسم العميل.','Customer messages with named templates.','Messages clients avec modèles personnalisés.']],
  ['kanban',['خدمة العملاء','Support tickets','Service client'],['تذاكر دعم بمهلة استجابة، مع نسبة الالتزام ورضا العملاء.','Tickets with response deadlines, SLA compliance and customer satisfaction.','Tickets avec délais SLA, taux de respect et satisfaction client.']],
  ['chart',['التسويق والحملات','Marketing campaigns','Campagnes'],['نظّم حملاتك وقِس نتيجتها.','Run campaigns and measure results.','Lancez et mesurez vos campagnes.']],
  ['flow',['محرك الأتمتة','CRM automation','Automatisation CRM'],['عند حدث معين تُنشأ المهمة أو الرسالة تلقائياً.','A trigger creates the task or message for you.','Un déclencheur crée la tâche ou le message.']],
  ['chat',['مساعد المبيعات الذكي','Sales assistant','Assistant commercial'],['اقتراحات للخطوة التالية مع كل عميل.','Suggests the next step for each customer.','Propose la prochaine action.']],
  ['table',['الإعدادات والصلاحيات','Settings & permissions','Réglages et droits'],['حدّد من يرى ماذا داخل CRM.','Decide who sees what inside the CRM.','Définissez qui voit quoi.']]]},
 {id:'ecommerce',icon:'🚚',color:'#f59e0b',name:['التجارة الإلكترونية والشحن','E-commerce & Shipping','E-commerce et livraison'],tag:['من الطلب إلى التحصيل','From order to cash collection','De la commande à l’encaissement'],subs:[
  ['table',['الطلبات','Orders','Commandes'],['استقبل الطلبات وأكّدها مع الزبون.','Receive orders and confirm them with buyers.','Recevez et confirmez les commandes.']],
  ['cards',['الفريق والإشعارات','Team & notifications','Équipe et notifications'],['وزّع العمل وأبلغ الزبون بحالة طلبه.','Assign work and keep buyers informed.','Répartissez le travail, informez le client.']],
  ['flow',['التحضير والتغليف','Picking & packing','Préparation et emballage'],['قائمة تحضير ثم فحص جودة قبل الإغلاق.','Pick list, then quality check before sealing.','Préparation puis contrôle qualité.']],
  ['doc',['بيان الشحن','Shipment manifest','Bordereau'],['ملف جاهز لشركة التوصيل حتى بدون ربط API.','A courier-ready file even without an API.','Fichier prêt pour le transporteur, même sans API.']],
  ['map',['التتبع والمرتجعات','Tracking & returns','Suivi et retours'],['تتبّع الشحنة وعالج المرتجع.','Follow the parcel and process returns.','Suivez le colis, traitez les retours.']],
  ['chart',['التحصيل والتقارير','COD & reports','Encaissements et rapports'],['تسويات الدفع عند الاستلام وأداء الناقلين.','Cash-on-delivery settlements and courier performance.','Règlements à la livraison et performance.']]]},
 {id:'purchases',icon:'🏭',color:'#22c55e',name:['المشتريات والموردون','Purchases & Suppliers','Achats et fournisseurs'],tag:['اشترِ بذكاء','Buy smarter','Achetez mieux'],subs:[
  ['doc',['فواتير الشراء','Purchase invoices','Factures d’achat'],['أدخل المشتريات فيزيد المخزون تلقائياً.','Enter purchases; stock increases automatically.','Saisissez l’achat, le stock augmente.']],
  ['table',['الموردون','Suppliers','Fournisseurs'],['حساب كل مورد ومستحقاته.','Every supplier’s account and balance.','Compte et solde de chaque fournisseur.']],
  ['chart',['أداء الموردين','Supplier insights','Analyse fournisseurs'],['اعرف من يتأخر في التسليم.','See who delivers late.','Repérez les retards de livraison.']]]},
 {id:'money',icon:'💰',color:'#14b8a6',isNew:true,name:['الصندوق والمالية','Cash & Finance','Caisse et finance'],tag:['كل قرش في مكانه','Every cent accounted for','Chaque centime suivi'],subs:[
  ['cash',['الصندوق والإقفال اليومي','Cash register & daily close','Caisse et clôture'],['عُدّ الصندوق آخر اليوم وقارن بالمتوقع.','Count the drawer and compare with expected.','Comptez la caisse et comparez.']],
  ['table',['الديون','Debts','Créances'],['من عليه ومن له، مع تمييز المتأخر.','Who owes what, with overdue highlighted.','Qui doit quoi, retards signalés.']],
  ['doc',['المصاريف','Expenses','Dépenses'],['سجّل المصاريف وصنّفها.','Record and categorise expenses.','Enregistrez et classez les dépenses.']],
  ['chart',['المالية والميزانية','Finance & budgeting','Finance et budget'],['أرباح ومصاريف وميزانية في لوحة واحدة.','Profit, cost and budget on one board.','Résultat, charges et budget réunis.']],
  ['table',['المحاسبة العامة بالقيد المزدوج','Double-entry general ledger','Comptabilité en partie double'],['قيود تلقائية، ميزان مراجعة، قائمة دخل وميزانية عمومية.','Automatic journal entries, trial balance, income statement and balance sheet.','Écritures automatiques, balance, compte de résultat et bilan.']]]},
 {id:'reports',icon:'📊',color:'#6366f1',name:['التقارير والتحليلات الذكية','Reports & Insights','Rapports et analyses'],tag:['قرارات مبنية على أرقام','Decisions backed by numbers','Décidez avec les chiffres'],subs:[
  ['chart',['مركز التقارير','Report centre','Centre de rapports'],['مبيعات وأرباح ومخزون بأي فترة.','Sales, profit and stock for any period.','Ventes, marge et stock par période.']],
  ['table',['تحليل ABC والزبائن','ABC & customer analysis','Analyse ABC et clients'],['ما يحقق دخلك، وما يجمّد مالك، ومن قد تخسره.','What earns, what sits frozen, who may leave.','Ce qui rapporte, ce qui dort, qui risque de partir.']],
  ['chart',['مقارنة الفروع والأرشيف','Branch comparison & archive','Comparaison et archives'],['قارن أداء الفروع وارجع إلى أي شهر.','Compare branches and revisit any month.','Comparez les sites et revoyez chaque mois.']]]},
 {id:'branches',icon:'🏬',color:'#f97316',name:['الفروع المتعددة','Multi-branch','Multi-sites'],tag:['كل فروعك من شاشة واحدة','All branches from one screen','Tous vos sites sur un écran'],subs:[
  ['map',['إدارة الفروع','Branch management','Gestion des sites'],['أضف فرعاً أو نقطة بيع جديدة بمخزونها.','Add a branch or till with its own stock.','Ajoutez un site avec son stock.']],
  ['table',['المستخدمون والصلاحيات','Users & roles','Utilisateurs et rôles'],['لكل موظف صلاحياته وفرعه.','Each person gets a role and a branch.','Chacun son rôle et son site.']]]},
 {id:'hr',icon:'👥',color:'#a855f7',name:['الموارد البشرية','Human Resources','Ressources humaines'],tag:['من التوظيف إلى نهاية الخدمة','From hiring to leaving','Du recrutement au départ'],subs:[
  ['cards',['الموظفون والمهام','Employees & tasks','Employés et tâches'],['ملف كل موظف ومهامه.','Each employee’s file and tasks.','Dossier et tâches de chacun.']],
  ['calendar',['الإجازات','Leave','Congés'],['طلب وموافقة ورصيد يتراكم تلقائياً.','Request, approve, balance accrues itself.','Demande, validation, solde automatique.']],
  ['table',['الحضور','Attendance','Présence'],['دخول وخروج وحساب التأخر وساعات العمل.','Check-in and out with lateness and hours.','Pointage, retards et heures.']],
  ['kanban',['التوظيف','Recruitment','Recrutement'],['الوظائف ومسار المرشحين.','Vacancies and the candidate pipeline.','Postes et suivi des candidats.']],
  ['chart',['الأداء والتدريب','Performance & training','Performance et formation'],['تقييم موزون ومتابعة الدورات وتكلفتها.','Weighted reviews, courses and cost.','Évaluation pondérée et formations.']],
  ['doc',['الانضباط وقوائم الإجراءات','Discipline & checklists','Discipline et listes'],['مكافآت وإنذارات وخطوات الاستقبال والمغادرة.','Rewards, warnings, onboarding and exit steps.','Primes, avertissements, arrivée et départ.']]]},
 {id:'offers',icon:'🏷️',color:'#ef4444',name:['العروض والتخفيضات','Offers & Discounts','Offres et remises'],tag:['اجذب زبائن أكثر','Attract more customers','Attirez plus de clients'],isNew:true,subs:[
  ['cards',['تخفيضات على المنتجات','Product discounts','Remises produits'],['خصم بنسبة أو بمبلغ على منتج أو صنف كامل، بتاريخ بداية ونهاية.','A percentage or fixed discount on a product or a whole category, with start and end dates.','Remise en % ou en montant sur un produit ou une catégorie, avec dates de début et de fin.']],
  ['pos',['عروض اشترِ واحصل مجاناً','Buy X, get Y free','Achetez X, recevez Y'],['عروض مثل 2+1 تُطبَّق تلقائياً في نقطة البيع.','Deals like 2+1 apply automatically at the point of sale.','Les offres type 2+1 s’appliquent automatiquement en caisse.']],
  ['calendar',['عروض موسمية ومؤقتة','Seasonal & flash sales','Soldes saisonnières et flash'],['جدوِل عروض رمضان والأعياد والعروض السريعة بعدّاد تنازلي.','Schedule Ramadan, holiday and flash sales with a countdown.','Programmez les soldes de fêtes et les ventes flash avec compte à rebours.']],
  ['doc',['خصم على الفاتورة كاملة','Whole-invoice discounts','Remise sur la facture'],['خصم على مجموع الفاتورة، يظهر بوضوح في الإيصال والتقارير.','A discount on the invoice total, shown clearly on the receipt and in reports.','Remise sur le total, visible sur le ticket et dans les rapports.']]]},
 {id:'automation',icon:'⚡',color:'#eab308',name:['الأتمتة والذكاء الاصطناعي','Automation & AI','Automatisation et IA'],tag:['دع البرنامج يعمل عنك','Let the software do the routine','Laissez le logiciel faire'],subs:[
  ['flow',['قواعد الأتمتة','Automation rules','Règles'],['قواعد تعمل تلقائياً ما دام البرنامج مفتوحاً.','Rules run automatically while the app is open.','Les règles tournent tant que l’application est ouverte.']],
  ['table',['سجل التنفيذ','Execution log','Journal'],['راجع ما نُفّذ ومتى.','Review what ran and when.','Vérifiez ce qui a été exécuté.']],
  ['chat',['مركز الذكاء الاصطناعي','AI centre','Centre IA'],['اسأل عن متجرك واحصل على اقتراحات.','Ask about your store and get suggestions.','Interrogez votre magasin, recevez des conseils.']]]},
 {id:'platform',icon:'☁️',color:'#38bdf8',name:['العمل دون إنترنت والمزامنة','Offline, Sync & Backup','Hors ligne, synchro et sauvegarde'],tag:['لا يتوقف عملك','Your business never stops','Votre activité continue'],subs:[
  ['cash',['العمل دون إنترنت','Offline work','Mode hors ligne'],['تابع البيع حتى عند انقطاع الشبكة.','Keep selling when the network drops.','Vendez même sans réseau.']],
  ['flow',['المزامنة السحابية','Cloud sync','Synchronisation'],['تنتقل البيانات إلى السحابة عند عودة الاتصال.','Data syncs when the connection returns.','Synchronisation au retour du réseau.']],
  ['doc',['النسخ الاحتياطي','Backup','Sauvegarde'],['نسخ محلي وإلى Google Drive.','Back up locally and to Google Drive.','Sauvegarde locale et Google Drive.']],
  ['cards',['طبيعة نشاطك','Your business sector','Votre secteur'],['اختر مجال عملك فيتكيف البرنامج معه.','Pick your field and the app adapts.','Choisissez votre métier, l’app s’adapte.']]]}
];
