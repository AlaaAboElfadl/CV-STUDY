window.COURSE_DATA.modules.push({
  id: "section-1",
  type: "section",
  order: 1,
  shortLabel: "سكشن 1",
  title: "Section 1: OpenCV & NumPy Image Fundamentals",
  arabicTitle: "أساسيات التعامل مع الصور بـ OpenCV و NumPy",
  sourceFiles: [
    "CV_section_1.pptx (16 سلايد)",
    "Computer_Vision_section_1.ipynb (38 خلية)"
  ],
  totalSourceSlides: 16,
  overview:
    "أهلا بيك يا بطل في أول سكشن عملي في الكورس! في المحاضرتين اللي فاتوا فهمنا نظريا يعني إيه صورة رقمية (`Digital Image`) وإزاي بتتحول من ضوء وحقيقة لمصفوفة أرقام. النهارده هننزل أرض الواقع ونفتح بايثون ومكتبة (`OpenCV`) مع (`NumPy`) عشان نشوف بعنينا إن الصورة اللي قدامك دي مش أكتر من مصفوفة أرقام (`Array`) بنقرأها، نعدلها، نفصل قنواتها، ونحفظها تاني. السكشن ده هو الأساس اللي هتقف عليه في كل سكشن ومشروع جاي، فأي تفصيلة صغيرة هنا زي ترتيب (`BGR`) أو الـ (`uint8`) أو ترتيب الإحداثيات `[y, x]` هتفرق معاك جامد في الكود وفي الامتحان.",
  workExample:
    "في أي مشروع (`Computer Vision`) شغال عليه في شركة — سواء بتبني (`FastAPI`) سيرفس بتستقبل صور بطاقات أو كاميرات مراقبة وبتعملها (`Preprocessing`) قبل ما تدخل على موديل (`PyTorch`) أو (`ONNX`) — أول 10 سطور كود دايما هما: تقرأ الصورة وتتحقق إنها مش `None`، تتأكد من الـ `shape` والـ `dtype`، تحولها من (`BGR`) لـ (`RGB`) لأن أغلب الموديلات متدربة على (`RGB`)، وتعملها (`Normalization`) لـ `float32` من غير ما تقع في فخ الـ (`uint8 Overflow`).",
  keyTakeaways: [
    "الصورة في (`OpenCV`) هي مصفوفة (`NumPy ndarray`): الرمادية شكلها `(H, W)` والملونة `(H, W, 3)` بترتيب قنوات (`BGR`) وليس (`RGB`).",
    "ترتيب الفهرسة في (`NumPy`) دايما صف ثم عمود `img[y, x]` حيث `y` ينزل لتحت و `x` يمشي لليمين، عكس كتابة النقط الرياضية `(x, y)`.",
    "نوع البيانات الافتراضي هو (`uint8`) بمدى `0..255` (بايت واحد لكل قيمة)، والجمع أو الطرح المباشر عليه يعمل (`Wrap-around`) بباقي القسمة على 256.",
    "التحويل من ملون لرمادي (`COLOR_BGR2GRAY`) بيقلل عدد القيم المخزنة والذاكرة بالظبط 3 مرات، بينما التحويل لـ `float32` بيضاعف استهلاك الرام 4 مرات مع ثبات `shape` و `size`.",
    "الـ (`Spatial Resolution`) هو عدد البكسلات (`Width x Height`) ومش بيساوي الحجم الفيزيائي للطباعة أو العرض على الشاشة لأن ده بيعتمد على (`DPI/PPI`).",
    "الـ (`NumPy Slicing`) زي `roi = img[y1:y2, x1:x2]` بيعمل (`View`) على نفس الذاكرة، يعني تعديل الـ `roi` بيعدل الصورة الأصلية إلا لو استخدمت `.copy()`."
  ],
  slides: [
    {
      slideNum: "1",
      title: "مقدمة للصور ومكتبة OpenCV (`Introduction to Images & OpenCV`)",
      tag: "مفهوم أساسي",
      callback:
        "في محاضرة 1 (`Chapter 1`) عرفنا الفرق بين معالجة الصور (`Image Processing`) والرؤية بالحاسب (`Computer Vision`)؛ هنا بنبدأ نترجم الكلام ده لأول خطوات عملية بـ (`Python`) و (`OpenCV`).",
      summary:
        "هدف السكشن هو فهم الصورة من وجهة نظر الكمبيوتر كمصفوفة أرقام نقدر نفحصها ونعدلها باستخدام بايثون و (`OpenCV`).",
      explanation: [
        "بص يا سيدي على الرسمة اللي في السلايد: مشهد بسيط فيه شمس ومبنى وشجرة ونجيلة. أنت كإنسان بتشوفه في جزء من الثانية وتقول ده مبنى وجنبه شجرة. لكن الكمبيوتر معندوش عين ولا خيال؛ هو مبيشوفش غير شبكة أرقام.",
        "هدفنا النهارده إننا نبص للصورة بعين الكمبيوتر: إزاي المشهد ده بيتحول لأرقام، وإزاي مكتبة (`OpenCV`) بتدينا الأدوات اللي نقدر بيها نقرأ الأرقام دي ونفحصها ونعدل فيها."
      ],
      points: [
        "الكمبيوتر لا يرى صورا وأشكالا بل يرى قيما رقمية منظمة في مصفوفات.",
        "لغة (`Python`) مع (`OpenCV`) و (`NumPy`) هي البيئة العملية اللي هنطبق بيها مفاهيم الكورس."
      ]
    },
    {
      slideNum: "2",
      title: "ما هي الرؤية بالحاسب؟ (`What is Computer Vision?`)",
      tag: "مفهوم أساسي",
      callback:
        "زي ما أخدنا في محاضرة 1 (`Chapter 1`) إن هدف الـ (`Computer Vision`) هو استخراج معنى وقرار من الصورة، مش بس تحسين شكلها للعين البشرية.",
      summary:
        "الرؤية بالحاسب هي تعليم الكمبيوتر استخراج معلومات مفيدة من الصور والفيديو، وده لا يبدأ إلا بعد تمثيل الصورة كبيانات رقمية.",
      explanation: [
        "الصورة الواحدة بيبقى جواها كنز من المعلومات: أجسام (`Objects`)، ألوان (`Colors`)، حواف (`Edges`)، ملامس (`Textures`)، أشكال (`Shapes`)، وعلاقات مكانية بين الأجسام (مين فوق مين ومين جنب مين).",
        "لكن قبل ما أي خوارزمية تعرف تكتشف جسم أو تقرأ لوحة عربية، لازم الصورة تتحول الأول لبيانات (`Data`) يقدر البرنامج يتعامل معاها. وهنا دور (`OpenCV`): بتوفرلنا أدوات جاهزة وسريعة لقراءة الصور وعرضها وتحويلها وتحليلها."
      ],
      points: [
        "الرؤية بالحاسب (`CV`) بتستخرج معلومات مفيدة من الصور والفيديو.",
        "تمثيل الصورة كبيانات رقمية هو الخطوة الإجبارية قبل أي خوارزمية اكتشاف أو تصنيف.",
        "مكتبة (`OpenCV`) بتغطي: القراءة (`Reading`)، العرض (`Displaying`)، التحويل (`Transforming`)، والتحليل (`Analyzing`)."
      ]
    },
    {
      slideNum: "3",
      title: "رحلة الصورة من المشهد الحقيقي للموديل (`From a Real Scene to Model`)",
      tag: "مفهوم أساسي",
      callback:
        "دي نفس سلسلة الـ (`DIP Pipeline`) اللي شفناها في محاضرة 1 (`Chapter 1`)، وهنكمل آخر مرحلتين فيها (`Features -> Model`) بالتفصيل لما نوصل لسكشن 5 وما بعده.",
      summary:
        "الصورة بتمر بـ 6 محطات متتالية: مشهد حقيقي -> كاميرا/ملف -> مصفوفة (`NumPy`) -> معالجة (`OpenCV`) -> استخراج خصائص (`Features`) -> موديل ونتائج.",
      explanation: [
        "خلينا نمشي مع المخطط خطوة بخطوة عشان الصورة الكبيرة للكورس كله تبقى واضحة في دماغك. البداية هي المشهد الحقيقي (`Real Scene`) عبارة عن أجسام وضوء منعكس منها.",
        "الكاميرا أو ملف الصورة (`Camera / File`) بيلتقط الضوء ده ويحوله لبكسلات (`Image Pixels`). لما نقرأ الملف في بايثون، بيتحول لمصفوفة (`NumPy Array`) كلها أرقام. بعدها بنستخدم (`OpenCV`) نعمل معالجة وتنظيف (`Processing`)، ومنها نستخرج خصائص (`Features`) ندخلها على موديل (`Model`) يطلعلنا النتائج النهائية (`Results`)."
      ],
      points: [
        "الكمبيوتر عمره ما بيخزن المشهد كـ 'صورة'، وإنما كأرقام تمثل شدة الضوء.",
        "سكاشن 1 إلى 4 بتركز على محطة (`NumPy Array -> OpenCV Processing`).",
        "بداية من سكشن 5 بننتقل لمحطة (`Features -> Model -> Results`)."
      ],
      examTrap:
        "ملاحظة لطيفة على السلايد الأصلية: في المربع الأخير مكتوب كلمة `reults` بالغلط وهي طبعا المقصود بيها `results` (النتائج). ركز في الامتحان على ترتيب المراحل الستة: المشهد -> الكاميرا/الملف -> مصفوفة NumPy -> معالجة OpenCV -> استخراج Features -> الموديل."
    },
    {
      slideNum: "4",
      title: "الصورة عبارة عن مصفوفة (`An Image is a Matrix (Array)`)",
      tag: "كود",
      callback:
        "في محاضرة 2 (`Chapter 2`) مثلنا الصورة رياضيا بالدالة `f(x, y)`؛ دلوقتي بنشوف تمثيلها العملي جوه بايثون كمصفوفة `2D` أو `3D` في (`NumPy`).",
      summary:
        "كل موقع في الصورة يمثل بكسل واحد (رقم واحد في الرمادي أو عدة أرقام للقنوات في الملون)، والصفوف هي الارتفاع والأعمدة هي العرض.",
      explanation: [
        "بص على المصفوفة الرمادية (`Grayscale Matrix`) اللي في السلايد: دي صورة صغيرة جدا مقاسها 5 صفوف في 6 أعمدة. البكسل اللي في الركن فوق شمال قيمته `20` فطالع غامق جدا، واللي في آخر الصف الأول قيمته `255` فطالع أبيض ناصع.",
        "في الصورة الرمادية كل بكسل بياخد رقم واحد بس يعبر عن شدة الإضاءة (`Intensity`). أما في الصورة الملونة فكل بكسل بيحتوي على مجموعة قيم تمثل القنوات (`Channels`). وبما إن الصفوف هي الارتفاع (`Height`) والأعمدة هي العرض (`Width`)، فمكتبة (`NumPy`) هي القلب النابض لأي شغل بـ (`OpenCV`)."
      ],
      code: {
        lang: "python",
        caption: "قراءة صورة كـ Grayscale وفحص أبعادها",
        snippet: `import cv2

gray = cv2.imread("image.jpg", cv2.IMREAD_GRAYSCALE)
print(gray.shape)  # (height, width)
print(type(gray))  # <class 'numpy.ndarray'>`
      },
      points: [
        "الصورة الرمادية (`Grayscale`): رقم واحد لكل بكسل -> مصفوفة ثنائية الأبعاد `(H, W)`.",
        "الصورة الملونة (`Color`): عدة أرقام لكل بكسل -> مصفوفة ثلاثية الأبعاد `(H, W, C)`."
      ]
    },
    {
      slideNum: "5",
      title: "البكسلات وأبعاد الصورة (`Pixels and Image Dimensions`)",
      tag: "مفهوم أساسي",
      summary:
        "البكسل هو أصغر وحدة قابلة للعنونة في الصورة، وأبعاد الصورة الملونة في (`NumPy`) هي `(height, width, channels)` أي صفوف ثم أعمدة ثم قنوات.",
      explanation: [
        "كلمة بكسل (`Pixel`) هي اختصار لـ (`Picture Element`) وهي أصغر خانة في شبكة الصورة نقدر نوصلها ونقرأ أو نعدل قيمتها.",
        "خد بالك بقى من ترتيب الأبعاد عشان دي أول حتة بتلخبط الناس: العرض (`Width`) هو عدد الأعمدة في اتجاه محور `x`، والارتفاع (`Height`) هو عدد الصفوف في اتجاه محور `y`. لكن لما تطبع `img.shape` في بايثون، الارتفاع (`Height`) بييجي الأول وبعده العرض (`Width`) وبعده عدد القنوات (`Channels`)."
      ],
      code: {
        lang: "python",
        caption: "استخراج الأبعاد من shape",
        snippet: `print(img.shape)  # e.g., (720, 1280, 3)
height, width, channels = img.shape
print("Rows (Height):", height)
print("Cols (Width):", width)
print("Total pixels:", height * width)`
      },
      example:
        "لو `img.shape` طلع `(720, 1280, 3)` فده معناه: 720 صف (الارتفاع `H`)، و 1280 عمود (العرض `W`)، و 3 قنوات لونية. عدد البكسلات = `720 * 1280 = 921,600` بكسل، وعدد القيم المخزنة = `921,600 * 3 = 2,764,800` قيمة.",
      examTrap:
        "اوعى تتلخبط بين طريقة كلام الناس عن دقة الشاشة (`1280 x 720` = عرض x ارتفاع) وبين `img.shape` في (`NumPy`) اللي دايما `(720, 1280, 3)` = ارتفاع x عرض x قنوات!"
    },
    {
      slideNum: "6",
      title: "الدقة المكانية (`Resolution`)",
      tag: "مفهوم أساسي",
      callback:
        "ده تطبيق مباشر على مفهوم الـ (`Sampling`) في محاضرة 2 (`Chapter 2`): كل ما زودت عدد العينات (البكسلات)، كل ما التفاصيل المكانية بانت أوضح.",
      summary:
        "الـ (`Resolution`) بيحدد عدد البكسلات المكونة للصورة، وكل ما زاد زادت القدرة على حفظ التفاصيل المكانية، لكنه مش مرادف مطلق لجودة الصورة ولا لحجم الملف.",
      explanation: [
        "بص على الثلاث صور في السلايد لنفس المشهد بمقاسات `12 x 8` ثم `24 x 16` ثم `48 x 32`. لما البكسلات قليلة جدا المبنى والشجرة بيبقوا مربعات كبيرة (تكسير أو `Pixelation`)؛ ولما زودنا البكسلات بدأت ملامح المشهد تبان أدق.",
        "بس ركز في نقطة مهمة جدا: الدقة العالية (`High Resolution`) مش معناها بالضرورة جودة عالية (`Image Quality`)! ممكن تصور صورة `4K` يعني `3840 x 2160` بس العدسة مش عاملة (`Focus`) أو فيها ضوضاء (`Noise`) أو مضغوطة جامد (`Compression`) فتطلع وحشة. وكمان الدقة مش هي نفسها حجم الملف على الهارد، ولا هي نفسها الحجم الفيزيائي في الطباعة."
      ],
      points: [
        "أمثلة شائعة: `640 x 480`، `1920 x 1080` (Full HD)، `3840 x 2160` (4K).",
        "جودة الصورة تعتمد أيضا على العدسات (`Optics`)، الضغط (`Compression`)، التركيز (`Focus`)، والضوضاء (`Noise`).",
        "في (`NumPy`)، الدقة تظهر مباشرة في `img.shape[1]` (العرض) و `img.shape[0]` (الارتفاع)."
      ],
      workNote:
        "في مشاريع الـ (`Deep Learning`)، زيادة الـ (`Resolution`) بشكل مبالغ فيه مش دايما حلوة لأن استهلاك الـ (`GPU VRAM`) وزمن الـ (`Inference`) بيزيدوا مع حاصل ضرب `H * W`. بنختار أقل دقة تحافظ على التفاصيل اللي الموديل محتاجها."
    },
    {
      slideNum: "7",
      title: "الصورة الرمادية مقابل الملونة (`Grayscale vs. Color`)",
      tag: "مقارنة",
      summary:
        "الصورة الرمادية تستخدم قناة واحدة للإضاءة بدل 3 قنوات في الملونة، وده يقلل استهلاك الذاكرة للثلث ويبسط الخوارزميات لما اللون ميكونش مهم.",
      explanation: [
        "السؤال اللي لازم تسأله لنفسك كمهندس رؤية بالحاسب قبل ما تبدأ أي مشروع: هل اللون فعلا مهم للمهمة دي؟ لو بتقرأ نص من مستند (`OCR`) أو بتكتشف حواف مبنى أو بتحسب بصمة، اللون مش هيفيدك، بالعكس هيزود الحسابات على الفاضي.",
        "التحويل لـ (`Grayscale`) باستخدام `cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)` بيحول كل بكسل من 3 أرقام لرقم واحد بس (شدة إضاءة من 0 لـ 255). ده بيقلل الذاكرة 3 مرات بالظبط ويسرع المعالجة بشكل ملحوظ."
      ],
      code: {
        lang: "python",
        caption: "تحويل صورة ملونة لرمادية باستخدام cv2.cvtColor",
        snippet: `import cv2

img = cv2.imread("scene.jpg")                  # (H, W, 3)
gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)   # (H, W)
print("Color:", img.shape, "-> Gray:", gray.shape)`
      },
      examTrap:
        "خد بالك! الرسمة في السلايد كاتبة `Grayscale: H x W x 1` كمفهوم نظري إن فيها قناة واحدة، لكن فعليا في (`OpenCV`) و (`NumPy`) لما تحول بـ `COLOR_BGR2GRAY` أو تقرأ بـ `IMREAD_GRAYSCALE` بيكون `gray.shape` هو `(H, W)` فقط (`ndim == 2`) مش `(H, W, 1)`."
    },
    {
      slideNum: "8",
      title: "ترتيب الألوان RGB مقابل BGR (`RGB vs. BGR`)",
      tag: "مقارنة",
      summary:
        "الترتيب المتعارف عليه هو (`RGB`: أحمر، أخضر، أزرق)، لكن (`OpenCV`) تقرأ الصور الملونة افتراضيا بترتيب (`BGR`: أزرق، أخضر، أحمر).",
      explanation: [
        "دي أشهر غلطة بيقع فيها أي حد بيتعلم (`OpenCV`) لأول مرة، وحتى مبرمجين كبار بينسوها ساعات! العالم كله (شاشات، متصفحات، `Matplotlib`، `PIL`، `PyTorch`) شغال بترتيب (`RGB`: Red, Green, Blue).",
        "لكن (`OpenCV`) تاريخيا مبنية على ترتيب (`BGR`: Blue, Green, Red). فلو بصيت على البكسل اللي في السلايد `BGR = [120, 200, 255]`، فالـ `120` ده الأزرق، الـ `200` ده الأخضر، والـ `255` ده الأحمر! لو عرضت الصورة دي مباشرة على (`Matplotlib`) من غير تحويل، الأحمر هيطلع أزرق والأزرق هيطلع أحمر ووشوش الناس هتبقى زرقاء زي السنافر."
      ],
      code: {
        lang: "python",
        caption: "قراءة قيم القنوات الثلاثة لبكسل واحد في OpenCV",
        snippet: `pixel = img[100, 200]       # returns [B, G, R]
b, g, r = img[100, 200]     # unpacking in BGR order
print(f"Blue={b}, Green={g}, Red={r}")`
      },
      examTrap:
        "في الامتحان لو سألك: القيمة `[0, 0, 255]` في (`OpenCV BGR`) تمثل أي لون؟ الإجابة **أحمر صافي (`Pure Red`)** مش أزرق! بينما `[255, 0, 0]` هي الأزرق الصافي. لكن `[255, 255, 255]` أبيض و `[0, 0, 0]` أسود في الاثنين (`RGB` و `BGR`)."
    },
    {
      slideNum: "9",
      title: "قنوات الصورة (`Channels`)",
      tag: "كود",
      summary:
        "تقدر تتخيل الصورة الملونة كـ 3 مصفوفات ثنائية الأبعاد (`2D`) مرصوصة فوق بعض: القناة 0 للأزرق، 1 للأخضر، و 2 للأحمر.",
      explanation: [
        "بص على الشكل التوضيحي في السلايد: بدل ما تتعامل مع الصورة الملونة ككتلة واحدة، تخيلها زي 3 ورقات شفافين فوق بعض، كل ورقة ليها نفس الارتفاع `H` ونفس العرض `W` بالظبط.",
        "الورقة رقم `0` هي مصفوفة الأزرق (`Blue`)، رقم `1` هي الأخضر (`Green`)، ورقم `2` هي الأحمر (`Red`). وده بيديك مرونة رهيبة إنك تفحص أو تعدل قناة واحدة لوحدها باستخدام الـ (`Slicing`) بتاع (`NumPy`) أو دوال (`OpenCV`)."
      ],
      code: {
        lang: "python",
        caption: "استخراج كل قناة منفردة باستخدام NumPy slicing",
        snippet: `blue  = img[:, :, 0]   # Channel 0 -> Blue, shape (H, W)
green = img[:, :, 1]   # Channel 1 -> Green, shape (H, W)
red   = img[:, :, 2]   # Channel 2 -> Red, shape (H, W)
print(blue.shape, green.shape, red.shape)`
      },
      points: [
        "كل قناة مفردة هي مصفوفة `2D` مقاسها `(H, W)`.",
        "تصفير قناة الأزرق `img[:, :, 0] = 0` يشيل اللون الأزرق من الصورة كلها ويخليها تميل للأصفر (أحمر + أخضر)."
      ]
    },
    {
      slideNum: "10",
      title: "نوع البيانات uint8 (`uint8: The Common Pixel Data Type`)",
      tag: "مفهوم أساسي",
      callback:
        "ارجع لمحاضرة 2 (`Chapter 2`) عند درس الـ (`Quantization`): قلنا لما يكون عمق البت `k = 8 bits` بنحصل على `L = 2^8 = 256` مستوى إضاءة من `0` إلى `255`. ده بالظبط هو نوع `uint8` في البرمجة!",
      summary:
        "الـ (`uint8`) يعني عدد صحيح غير سالب بحجم 8 بت (1 بايت)، مداه من `0` إلى `255` (256 قيمة ممكنة)، وهو النوع القياسي لتخزين الصور.",
      explanation: [
        "ليه أغلب الصور في الدنيا بتتخزن كـ `uint8`؟ عشان كل قيمة بتحتاج بايت واحد بس (`8 bits`)، فبيدينا توازن ممتاز بين حجم ذاكرة صغير ودقة ألوان كافية جدا للعين البشرية (`2^8 = 256` درجة لكل قناة، يعني `256^3 = 16.7` مليون لون!).",
        "في الصور الرمادية، `0` يعني أسود تماما و `255` يعني أبيض تماما واللي بينهم درجات رمادي زي التدريج اللي في السلايد (`0, 64, 128, 192, 255`). وفي كل قناة لونية، `0` يعني أقل شدة (غياب اللون) و `255` يعني أقصى شدة."
      ],
      formula: "Range of uint8 = [0, 2^8 - 1] = [0, 255]  (256 possible values, 1 byte/element)",
      code: {
        lang: "python",
        caption: "التأكد من نوع بيانات الصورة",
        snippet: `print(img.dtype)  # uint8
print("Min:", img.min(), "Max:", img.max())`
      },
      examTrap:
        "لأن `uint8` غير سالب (`Unsigned`) ولا يستوعب قيم فوق `255`، أي عملية حسابية مباشرة عليه في (`NumPy`) بتلف حولين 256 (`Modulo 256 Wrap-around`)! هنتدرب على الفخ ده عمليا في بطاقات النوتبوك بعد شوية."
    },
    {
      slideNum: "11",
      title: "إحداثيات الصورة (`Image Coordinates`)",
      tag: "مفهوم أساسي",
      callback:
        "في محاضرة 2 (`Chapter 2`) شوفنا إن نقطة الأصل `(0, 0)` في الصور الرقمية بتكون في الركن العلوي الأيسر (`Top-Left`) مش السفلي الأيسر زي الرسم البياني العادي.",
      summary:
        "الفهرسة في (`NumPy/OpenCV`) تبدأ من `(0, 0)` في الركن العلوي الأيسر وتُكتب دائما `img[y, x]` (الصف أولا ثم العمود).",
      explanation: [
        "بص على الشبكة اللي في السلايد: المربع الأصفر مكتوب جواه `(2, 4)`، وده معناه الصف رقم `y = 2` (تالت صف من فوق لأننا بنعد من 0) والعمود رقم `x = 4` (خامس عمود من الشمال).",
        "احفظ القاعدة الذهبية دي: محور `y` هو الصفوف وبيزيد لتحت، ومحور `x` هو الأعمدة وبيزيد لليمين. ولما تجيب بكسل من المصفوفة في (`NumPy`) بتكتب دايما `img[y, x]` مش `img[x, y]`."
      ],
      code: {
        lang: "python",
        caption: "الوصول لبكسل عند صف 100 وعمود 200",
        snippet: `y, x = 100, 200
pixel = img[y, x]        # row=100, col=200
print("Pixel BGR:", pixel)`
      },
      examTrap:
        "تريكة بتتكرر في كل امتحان (وهنحتاجها جامد في سكشن 2!): في فهرسة (`NumPy`) بنكتب `img[y, x]`، لكن في دوال الرسم وتغيير الحجم في (`OpenCV`) زي `cv2.circle` و `cv2.resize` بنمرر النقط والأبعاد بترتيب `(x, y)` و `(width, height)`!"
    },
    {
      slideNum: "12",
      title: "النموذج الذهني لمصفوفة NumPy (`NumPy Representation: The Mental Model`)",
      tag: "كود",
      summary:
        "الصورة في (`OpenCV`) هي مصفوفة (`NumPy`)، فبنستخدم الـ (`Slicing`) `img[y1:y2, x1:x2]` لاختيار منطقة اهتمام (`ROI`)، لكن خلي بالك إنه بيعمل (`View`) مش نسخة مستقلة.",
      explanation: [
        "السلايد دي بتلخص الخريطة الذهنية كلها في 3 كروت: الرمادي `(H, W)`، الملون `(H, W, 3)`، وأي منطقة مستطيلة جوه الصورة بنسميها منطقة اهتمام (`Region of Interest - ROI`) وبنجيبها بالـ (`Slicing`): `img[y1:y2, x1:x2]`.",
        "بس اقف هنا ثانية! في (`NumPy`)، لما تكتب `roi = img[100:300, 200:500]` وبعدين تغير `roi[:, :, 0] = 0`، أنت مش بس عدلت في `roi`، ده الصورة الأصلية `img` نفسها اتعدلت في المنطقة دي! ليه؟ لأن الـ (`Slicing`) في (`NumPy`) بيرجع (`View`) بيشاور على نفس المكان في الذاكرة عشان يوفر رام وسرعة."
      ],
      code: {
        lang: "python",
        caption: "الفرق بين View (تعديل الأصل) و Copy (نسخة مستقلة)",
        snippet: `# View: modifying roi ALSO modifies img!
roi = img[100:300, 200:500]
roi[:, :, 0] = 0               # zeros Blue inside img too

# Independent copy: original img stays untouched
safe_roi = img[100:300, 200:500].copy()
safe_roi[:, :, 0] = 0`
      },
      workNote:
        "المعلومة دي بتنقذك من (`Bugs`) خبيثة في الشغل: لو بتاخد (`Crop`) من فريم كاميرا عشان ترسم عليه أو تعمل عليه (`Debug Visualization`)، لازم تعمل `.copy()` عشان ما تبوظش الفريم الأصلي اللي داخل على الموديل."
    },
    {
      slideNum: "13",
      title: "تطبيق عملي 1: القراءة والعرض والفحص (`Practical 1: Load, Display, Inspect`)",
      tag: "تطبيق",
      summary:
        "أصغر سير عمل عملي في (`OpenCV`): قراءة الصورة والتحقق من أنها ليست `None`، طباعة `shape` و `dtype`، ثم عرضها وانتظار ضغطة زر وإغلاق النوافذ.",
      explanation: [
        "هنا بنبدأ أول سكريبت عملي حقيقي. أول خطوة `cv2.imread(\"input.jpg\")`. وهنا عادة هندسية لازم تلتزم بيها دايما: اختبر `if img is None:`! لأن (`OpenCV`) لو لقت المسار غلط أو الملف بايظ مش بترمي (`Exception`)، دي بترجع `None` بهدوء، ولو كملت كودك هينفجر قدامك في سطر `img.shape` بخطأ `AttributeError`.",
        "بعد ما تتأكد إنها اتقرأت، افحص `shape` و `dtype`، وبعدين اعرضها بـ `cv2.imshow` (على جهازك المحلي)، ولازم بعدها `cv2.waitKey(0)` عشان الشباك يفضل مفتوح لحد ما تدوس أي زرار، وفي الآخر `cv2.destroyAllWindows()` عشان تقفل النوافذ بنضافة."
      ],
      code: {
        lang: "python",
        caption: "أبسط Workflow لقراءة وفحص وعرض صورة محليا",
        snippet: `import cv2

img = cv2.imread("input.jpg")
if img is None:
    raise FileNotFoundError("Image could not be loaded")

print("shape:", img.shape)
print("dtype:", img.dtype)

cv2.imshow("Image", img)
cv2.waitKey(0)
cv2.destroyAllWindows()`
      },
      examTrap:
        "سؤال مشهور: إيه اللي بيحصل لو مررت مسار ملف مش موجود لـ `cv2.imread()`؟ الإجابة: لا يرمي `FileNotFoundError` من تلقاء نفسه، بل يرجع `None`! وكمان `cv2.imshow()` بتشتغل على جهازك المحلي فقط ومبتشتغلش مباشرة في (`Google Colab`)."
    },
    {
      slideNum: "14",
      title: "تطبيق عملي 2: قراءة وتعديل بكسلات ومناطق (`Practical 2: Access & Modify Pixels/Regions`)",
      tag: "تطبيق",
      summary:
        "تقدر تقرأ أو تغير بكسل واحد بـ `img[y, x] = [B, G, R]` أو تلون منطقة مستطيلة كاملة بسطر واحد `img[y1:y2, x1:x2] = [B, G, R]`.",
      explanation: [
        "عشان تتأكد إن الصورة فعلا مصفوفة أرقام تحت إيدك، جرب تغير فيها بإيدك! السطر `img[100, 200] = [0, 0, 255]` بيغير بكسل واحد بس للون الأحمر (بترتيب `BGR`). بس بكسل واحد صغير جدا فممكن متلاحظوش بعينك على صورة كبيرة.",
        "عشان تشوف التغيير واضح زي المربع المرسوم في السلايد، بنعدل منطقة مستطيلة كاملة `img[120:220, 150:300] = [255, 0, 0]` وده بيلون مستطيل ارتفاعه `100` بكسل (`220 - 120`) وعرضه `150` بكسل (`300 - 150`) باللون الأزرق الصافي."
      ],
      code: {
        lang: "python",
        caption: "قراءة وتعديل بكسل واحد ومنطقة مستطيلة كاملة",
        snippet: `# Read one pixel at row=100, col=200
pixel = img[100, 200]
print("Before:", pixel)

# Change one pixel to pure Red (BGR)
img[100, 200] = [0, 0, 255]
print("After:", img[100, 200])

# Paint a 100x150 rectangular region pure Blue (BGR)
img[120:220, 150:300] = [255, 0, 0]`
      }
    },
    {
      slideNum: "15",
      title: "تطبيق عملي 3: حفظ النتيجة (`Practical 3: Save the Result`)",
      tag: "تطبيق",
      summary:
        "بعد التعديل بنحفظ المصفوفة كملف صورة بـ `cv2.imwrite()`، وامتداد الملف اللي بتكتبه هو اللي بيحدد صيغة الحفظ (`JPG`, `PNG`, ...).",
      explanation: [
        "بعد ما قرأنا الصورة وفحصناها وعدلنا فيها، آخر خطوة في الدورة الكاملة (5 خطوات: `1. Read -> 2. Inspect -> 3. Access -> 4. Modify -> 5. Save`) هي حفظ النتيجة على الهارد باستخدام `cv2.imwrite(\"modified.jpg\", img)`.",
        "الدالة بترجع `True` لو الحفظ نجح و `False` لو فشل (مثلا المجلد مش موجود). وميزة حلوة إنك مش محتاج تحدد صيغة الملف في معامل منفصل؛ الامتداد اللي بتكتبه في الاسم (`.jpg` أو `.png`) هو اللي بيقول لـ (`OpenCV`) تحفظه بأي ترميز."
      ],
      code: {
        lang: "python",
        caption: "دورة العمل الكاملة: قراءة -> تحقق -> تعديل -> حفظ",
        snippet: `import cv2

img = cv2.imread("input.jpg")
if img is None:
    raise FileNotFoundError("Could not read input.jpg")

img[50:150, 50:150] = [0, 255, 0]   # Green square in BGR
ok = cv2.imwrite("modified.jpg", img)
print("Saved successfully:", ok)`
      },
      workNote:
        "في الشغل: لو بتحفظ (`Segmentation Masks`) أو صور محتاجة دقة بكسل بالظبط بدون فقدان (`Lossless`)، احفظها دايما `.png` مش `.jpg` لأن ضغط `JPEG` بيغير قيم البكسلات شوية (`Lossy Compression`)."
    },
    {
      slideNum: "16",
      title: "خلاصة سلايدات سكشن 1 (`What You Should Know After This Section`)",
      tag: "ملخص",
      summary:
        "مراجعة سريعة لأهم 7 مفاهيم في السلايدات مع المرجع الرسمي لـ (`OpenCV 4.x`) قبل الدخول في تفاصيل النوتبوك العملي.",
      explanation: [
        "قبل ما نقفل سلايدات الباوربوينت وندخل على الـ 38 خلية بتوع النوتبوك، راجع مع نفسك الأساسيات دي: الصورة = مصفوفة أرقام، أبعادها `H x W` أو `H x W x 3`، الرمادي قناة واحدة والملون في (`OpenCV`) ترتيبه `BGR`، النوع الأساسي `uint8` من `0` لـ `255`، الإحداثيات `img[y, x]`، والـ (`Slicing`) بيفتحلك قوة (`NumPy`) كلها.",
        "لو حبيت تتعمق أكتر في أي دالة، المرجع الرسمي `docs.opencv.org/4.x/` وتحديدا دروس `Getting Started with Images` و `Operations with Images` هما أفضل مصدر موثوق."
      ],
      points: [
        "الدوال الأساسية الأربعة: `cv2.imread()`، `cv2.imshow()`، `cv2.waitKey()`، `cv2.imwrite()`.",
        "المرجع الرسمي المقترح في السكشن: `OpenCV-Python Tutorials (docs.opencv.org/4.x/)`."
      ]
    },
    {
      slideNum: "عملي 1",
      title: "النوتبوك: بناء صورة اصطناعية وفحص خصائص NumPy (`size` مقابل `nbytes`)",
      tag: "كود",
      callback:
        "تطبيق عملي على خلايا `1-11` من النوتبوك، وربط مباشر بمعادلة حجم التخزين `M * N * k` اللي أخدناها في محاضرة 2 (`Chapter 2`).",
      summary:
        "بناء مصفوفة صورة من الصفر بـ `np.zeros` وفحص كل خصائص (`NumPy`) مع التفرقة الحاسمة بين `img.size` (عدد القيم) و `img.nbytes` (الحجم بالبايت في الرام).",
      explanation: [
        "في بداية النوتبوك (خلايا 1-11)، بنبني صورة اصطناعية (`Synthetic Image`) مقاسها `240 x 320 x 3` من غير ما نحتاج نرفع ملفات، ونرسم فيها 3 مستطيلات أزرق وأخضر وأحمر بـ (`NumPy Slicing`). وبعدين بنعمل فحص شامل لخصائص المصفوفة.",
        "ركز جدا في الفرق بين `img.size` و `img.nbytes` لأن ده سؤال امتحان مضمون! `img.size` هو إجمالي عدد القيم الرقمية المخزنة (`H * W * C`). أما `img.nbytes` فهو عدد البايتات اللي المصفوفة واخداها فعليا في الرام (`size * bytes_per_element`). لو النوع `uint8` (بايت واحد)، بيكون `nbytes == size`. لكن لو حولتها لـ `float32` (4 بايت)، فالـ `shape` والـ `size` بيفضلوا ثابتين بالظبط بينما `nbytes` بيتضاعف **4 مرات**!"
      ],
      table: {
        headers: ["النوع (`dtype`)", "حجم العنصر", "العلاقة بين `nbytes` و `size`", "الرام لصورة `720x1280x3`"],
        rows: [
          ["`uint8`", "1 Byte", "`nbytes = 1 * size`", "2.64 MB"],
          ["`int16`", "2 Bytes", "`nbytes = 2 * size`", "5.27 MB"],
          ["`float32`", "4 Bytes", "`nbytes = 4 * size`", "10.55 MB"],
          ["`float64`", "8 Bytes", "`nbytes = 8 * size`", "21.09 MB"]
        ]
      },
      code: {
        lang: "python",
        caption: "إنشاء صورة BGR اصطناعية وفحص خصائص NumPy (خلايا 5 و 9 و 11)",
        snippet: `import numpy as np

synthetic_bgr = np.zeros((240, 320, 3), dtype=np.uint8)
synthetic_bgr[40:120, 50:150] = (255, 0, 0)    # Blue
synthetic_bgr[80:180, 170:280] = (0, 255, 0)   # Green
synthetic_bgr[140:220, 90:230] = (0, 0, 255)   # Red

h, w = synthetic_bgr.shape[:2]
print("shape:", synthetic_bgr.shape, "ndim:", synthetic_bgr.ndim)
print("pixels:", h * w, "size:", synthetic_bgr.size, "nbytes:", synthetic_bgr.nbytes)
print("float32 nbytes:", synthetic_bgr.astype(np.float32).nbytes)`
      },
      examTrap:
        "سؤال امتحان خبيث: لو حولت صورة `uint8` لـ `float32`، إيه اللي بيتغير: `shape` ولا `size` ولا `nbytes`؟ الإجابة: `shape` و `size` ثابتين تماما، فقط `dtype` و `nbytes` (يتضاعف 4 مرات) هما اللي بيتغيروا!"
    },
    {
      slideNum: "عملي 2",
      title: "النوتبوك: الدقة المكانية مقابل حجم العرض والطباعة (`Resolution vs. DPI/PPI`)",
      tag: "مفهوم أساسي",
      callback:
        "توسعة لـ سلايد 6 وخلايا `12-13` في النوتبوك، ومرتبطة مباشرة بـ Q16 في بنك الأسئلة.",
      summary:
        "صورتان لهما نفس الـ (`Spatial Resolution`) بالظبط (مثلا `1280 x 720`) مش شرط يظهروا بنفس الحجم الفيزيائي على الشاشة أو الورق لأن الحجم الفيزيائي يعتمد على كثافة البكسلات (`DPI/PPI`).",
      explanation: [
        "في خلايا 12-13، النوتبوك بيوضح نقطة نظرية مهمة جدا في الامتحانات: إحنا بنكتب الدقة المكانية عادةً كـ `width x height` زي `320 x 240` أو `1920 x 1080`، ونجيبها من مصفوفة (`NumPy`) بالترتيب العكسي `(img.shape[1], img.shape[0])`.",
        "لكن لو عندك صورتين كل واحدة فيهم `1920 x 1080` بكسل، وعرضت واحدة على موبايل 6 بوصة والتانية على تليفزيون 55 بوصة (أو طبعت واحدة على `300 DPI` والتانية على `72 DPI`)، هل حجمهم الفيزيائي بالسنتيمتر هيبقى واحد؟ طبعا لأ! لأن الحجم الفيزيائي = عدد البكسلات مقسوما على كثافة البكسلات في البوصة (`PPI` للشاشات أو `DPI` للطباعة)."
      ],
      formula: "Physical Size (inches) = Pixels / DPI (or PPI)",
      code: {
        lang: "python",
        caption: "استخراج الدقة المكانية بترتيب (width, height)",
        snippet: `width = synthetic_bgr.shape[1]
height = synthetic_bgr.shape[0]
resolution = (width, height)
print(f"Resolution (W x H): {resolution[0]} x {resolution[1]}")`
      },
      examTrap:
        "صح أم خطأ (Q16): صورتان لهما نفس الدقة `1280 x 720` يجب أن يكون لهما نفس الحجم الفيزيائي عند العرض أو الطباعة. الإجابة: **خطأ (`False`)** — الحجم الفيزيائي يعتمد على إعدادات الشاشة والطباعة (`PPI / DPI`)."
    },
    {
      slideNum: "عملي 3",
      title: "النوتبوك: خيارات `cv2.imread()` والعرض في Colab والترميز في الذاكرة",
      tag: "كود",
      summary:
        "فهم أهم الـ (`Flags`) في `cv2.imread` (خصوصا `UNCHANGED` لقناة الشفافية Alpha)، وليه بنستخدم `Matplotlib` بدل `cv2.imshow` في (`Google Colab`)، ودور `imencode/imdecode`.",
      explanation: [
        "في خلايا 14-18، لما رفعنا صورة `world.PNG` (مقاسها `481 x 772`) وقرأناها بـ 3 (`Flags`) مختلفة شفنا فرق مهم جدا: `IMREAD_COLOR` (`1`) بترجع 3 قنوات `(481, 772, 3)` وبترمي قناة الشفافية (`Alpha`)؛ `IMREAD_GRAYSCALE` (`0`) بترجع `(481, 772)`؛ أما `IMREAD_UNCHANGED` (`-1`) فاحتفظت بقناة الشفافية ورجعت `(481, 772, 4)` (`BGRA`).",
        "كمان فيه خيارات مفيدة زي `IMREAD_REDUCED_COLOR_2/4/8` لتصغير الصورة أثناء القراءة مباشرة وتوفير الرام، و `IMREAD_ANYDEPTH` لقراءة صور 16-bit أو 32-bit. وفي بيئة (`Google Colab`)، دالة `cv2.imshow()` مبتشتغلش لأن الكود شغال على سيرفر سحابي مش جهازك، فبنعرض بـ `plt.imshow()` بعد التحويل لـ `RGB`."
      ],
      table: {
        headers: ["الـ Flag في `cv2.imread`", "القيمة الرقمية", "الوظيفة والشكل الناتج"],
        rows: [
          ["`cv2.IMREAD_COLOR`", "`1`", "ملون `BGR` بـ 3 قنوات `(H, W, 3)` ويهمل الـ Alpha"],
          ["`cv2.IMREAD_GRAYSCALE`", "`0`", "رمادي بقناة واحدة `(H, W)`"],
          ["`cv2.IMREAD_UNCHANGED`", "`-1`", "يقرأ الصورة كما هي شاملة قناة الـ Alpha `(H, W, 4)` في PNG"],
          ["`cv2.IMREAD_REDUCED_COLOR_2/4/8`", "-", "يقرأ ملون مع تصغير الأبعاد بمعامل 2 أو 4 أو 8"],
          ["`cv2.IMREAD_ANYDEPTH`", "-", "يحتفظ بعمق 16-bit أو 32-bit بدلا من تحويله لـ 8-bit"]
        ]
      },
      code: {
        lang: "python",
        caption: "مقارنة imread flags وحفظ وإعادة تحميل الصورة (خلايا 16 و 18)",
        snippet: `img_color = cv2.imread(image_path, cv2.IMREAD_COLOR)        # (481, 772, 3)
img_gray  = cv2.imread(image_path, cv2.IMREAD_GRAYSCALE)    # (481, 772)
img_unch  = cv2.imread(image_path, cv2.IMREAD_UNCHANGED)    # (481, 772, 4)

# Display safely in Google Colab using Matplotlib
plt.imshow(cv2.cvtColor(img_color, cv2.COLOR_BGR2RGB))
plt.axis("off")
plt.show()`
      },
      workNote:
        "في الـ (`Backend APIs`)، مش بنحفظ الصور على الهارد عشان نرجعها للعميل؛ بنستخدم `cv2.imdecode(buf, flags)` لقراءة الصورة مباشرة من بايتات الـ (`HTTP Request`) في الرام، و `cv2.imencode('.jpg', img)` لتحويلها تاني لبايتات نبعتها في الـ (`Response`)."
    },
    {
      slideNum: "عملي 4",
      title: "النوتبوك: التحويل بـ `cv2.cvtColor()` وتوفير الذاكرة 3x في Grayscale",
      tag: "مقارنة",
      callback:
        "الجدول اللي في خلية 21 بيفتح لنا الباب لفضاء (`HSV`) اللي هندرسه بالتفصيل في سكشن 2 (`Section 2`) عشان عزل الألوان.",
      summary:
        "مقارنة عملية بين العرض الخاطئ لـ `BGR` والعرض الصحيح بعد `COLOR_BGR2RGB`، وإثبات رياضي إن التحويل لـ `Grayscale` يخفض القيم المخزنة 3 مرات بالظبط.",
      explanation: [
        "في خلايا 19-24، النوتبوك بيعرضلك مقارنة بصرية حاسمة: لو عرضت `img_bgr` مباشرة بـ `plt.imshow(img_bgr)` الألوان بتتقلب (الأحمر والأزرق بيتبدلوا مكان بعض) لأن `Matplotlib` بتفترض إن أول قناة هي الأحمر.",
        "وفي نفس الخلايا، شفنا إن تحويل صورة ملونة أبعادها `(481, 772, 3)` إلى رمادية `cv2.cvtColor(img_bgr, cv2.COLOR_BGR2GRAY)` بيدي `(481, 772)`: عدد القيم نزل من `1,113,996` إلى `371,332` — يعني قَل بالظبط **3 مرات** مع ثبات الارتفاع والعرض. ونفس الكلام على صورة `720 x 1280 x 3` (`2,764,800` -> `921,600` قيمة)."
      ],
      code: {
        lang: "python",
        caption: "أهم تحويلات cv2.cvtColor في الكورس (خلية 22 و 24)",
        snippet: `rgb  = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2RGB)
gray = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2GRAY)
bgr_from_gray = cv2.cvtColor(gray, cv2.COLOR_GRAY2BGR)

# Wrong vs Right display in Matplotlib
plt.subplot(1, 2, 1); plt.imshow(img_bgr); plt.title("Wrong (BGR)")
plt.subplot(1, 2, 2); plt.imshow(rgb);     plt.title("Correct (RGB)")`
      },
      examTrap:
        "معلومة مهمة (Q17): تحويل صورة `(H, W, 3)` إلى `(H, W)` بيقلل عدد القيم والذاكرة بمعامل **3x** بالظبط. وخد بالك: لو رجعت الرمادي تاني بـ `COLOR_GRAY2BGR` هيبقى شكله `(H, W, 3)` بس الألوان الأصلية مش هترجع! كل بكسل هيبقى `[v, v, v]` (نفس القيمة متكررة 3 مرات)."
    },
    {
      slideNum: "عملي 5",
      title: "النوتبوك: فصل ودمج القنوات (`split`, `merge`, `extractChannel`, `insertChannel`)",
      tag: "كود",
      summary:
        "إتقان أدوات القنوات في (`OpenCV`): فصل كل القنوات بـ `split` وإعادة تجميعها بـ `merge`، أو استخراج واستبدال قناة واحدة فقط بـ `extractChannel` و `insertChannel`.",
      explanation: [
        "في خلايا 25-27، بدل ما نفصل القنوات يدوي بـ (`Slicing`)، (`OpenCV`) بتوفر دوال مخصصة: `b, g, r = cv2.split(img_bgr)` بتفصل الـ 3 قنوات لثلاث مصفوفات `2D`، ولما تعرض أي قناة منهم كـ `Grayscale`، المناطق المنورة (القريبة من 255) معناها إن اللون ده قوي جدا في المنطقة دي.",
        "ولو محتاج قناة واحدة بس بدل ما تفصل التلاتة وتستهلك ذاكرة، استخدم `cv2.extractChannel(img_bgr, 0)` لاستخراج قناة الأزرق فقط، و `cv2.insertChannel(new_ch, dst, 0)` لاستبدال قناة واحدة جوه نسخة من الصورة (مثلا نصفر قناة الأزرق بمصفوفة أصفار `np.zeros_like(b)`). وفيه كمان `cv2.mixChannels` لنسخ قنوات بمرونة بين المصفوفات."
      ],
      code: {
        lang: "python",
        caption: "فصل ودمج واستخراج وإدخال القنوات (خلايا 26 و 27)",
        snippet: `b, g, r = cv2.split(img_bgr)
merged = cv2.merge((b, g, r))
print("Exact match:", np.array_equal(merged, img_bgr))  # True

# Single-channel extraction & insertion
blue_only = cv2.extractChannel(img_bgr, 0)
modified = img_bgr.copy()
zero_ch = np.zeros_like(b)
modified = cv2.insertChannel(zero_ch, modified, 0)`
      },
      examTrap:
        "فخ امتحان شهير جدا (Q13): لو فصلت صورة `BGR` لـ `b, g, r = cv2.split(img)` وبعدين عملت `cv2.merge((r, g, b))`، هل ده بيرجع الصورة الأصلية؟ **لأ!** ده بيبدل قناتي الأحمر والأزرق مكان بعض (بيحولها لـ `RGB` فعليا). عشان ترجع الأصلية لازم `cv2.merge((b, g, r))` بنفس الترتيب."
    },
    {
      slideNum: "عملي 6",
      title: "النوتبوك: فخ الـ `uint8` Overflow والتحويل الآمن (`int16` و `float32`)",
      tag: "رياضيات",
      callback:
        "القاعدة دي هتفضل معاك طول الكورس: في سكشن 2 لما نعمل (`Hue Shift`) هنحول لـ `int16`، وفي سكشن 3 قبل إضافة ضوضاء جاوسية (`Gaussian Noise`) هنحول لـ `float32` عشان نهرب من نفس الفخ!",
      summary:
        "الحسابات المباشرة على `uint8` في (`NumPy`) بتعمل التفاف (`Wrap-around`) بباقي القسمة على 256؛ الحل الآمن هو التحويل لـ `int16` أو `float32` ثم `np.clip(0, 255)` قبل الرجوع لـ `uint8`.",
      explanation: [
        "بص على الخطر اللي في خلايا 28-30 وتمرين 5: افرض عندك بكسل فاتح قيمته `250` من نوع `uint8` وحبيت تفتحه شوية وتجمع عليه `10`. منطقيا أنت مستنيه يقف عند `255` (أبيض). لكن في (`NumPy`) بيحصل `Wrap-around`: `(250 + 10) % 256 = 4`! يعني البكسل الأبيض فجأة اتقلب أسود كحل!",
        "نفس الكارثة بتحصل في الطرح: لو عندك بكسل `5` وطرحت منه `10`، هيطلع `(5 - 10) % 256 = 251` (أبيض!). عشان كده القاعدة الذهبية في أي عملية حسابية على الصور هي: حول الأول لـ `np.int16` (للأعداد الصحيحة السالبة والموجبة) أو `np.float32` (للتطبيع `[0.0, 1.0]` والحسابات الدقيقة)، اعمل حساباتك، وبعدين اعمل `np.clip(..., 0, 255)` ورجعه `.astype(np.uint8)`."
      ],
      formula: "uint8 wrap-around: (250 + 10) mod 256 = 4  |  Safe: clip(int16(250) + 10, 0, 255) = 255",
      code: {
        lang: "python",
        caption: "الفرق بين uint8 wrap-around والحساب الآمن بالـ float32 و int16 (خلية 30 وتمرين 5)",
        snippet: `a = np.array([0, 100, 250, 255], dtype=np.uint8)
print("Unsafe wrap:", a + np.uint8(10))         # [10, 110, 4, 9] !

safe = np.clip(a.astype(np.int16) + 10, 0, 255).astype(np.uint8)
print("Safe clip:  ", safe)                     # [10, 110, 255, 255]

# Normalized float32 round trip
img_f = img_bgr.astype(np.float32) / 255.0
img_back = np.clip(img_f * 255.0, 0, 255).astype(np.uint8)
print("Round trip equal:", np.array_equal(img_back, img_bgr))`
      },
      examTrap:
        "فخ مزدوج (Q18 & Q19): ناتج `np.array([250], dtype=np.uint8) + 10` في (`NumPy`) هو **`4`** (بباقي القسمة على 256) وليس `255`! بينما دوال (`OpenCV`) نفسها زي `cv2.add()` بتعمل (`Saturation`) فتقف عند `255`."
    },
    {
      slideNum: "عملي 7",
      title: "النوتبوك: إحداثيات الأركان ودالة الفحص الشامل (`inspect_image`)",
      tag: "تطبيق",
      summary:
        "الوصول الدقيق لأركان ومركز الصورة بنظام (`Zero-based Indexing`) مع دالة فحص شاملة (`inspect_image`) تلخص كل خصائص أي صورة ملونة أو رمادية.",
      explanation: [
        "في خلايا 31-38، بنطبق آخر قطعتين في السكشن: أولا حساب الإحداثيات الحرجة لأي صورة أبعادها `h, w = img.shape[:2]`: الركن العلوي الأيسر دايما `(x=0, y=0)` -> `img[0, 0]`، المركز `(x=w//2, y=h//2)` -> `img[h//2, w//2]`، والركن السفلي الأيمن هو `(x=w-1, y=h-1)` -> `img[h-1, w-1]` (خد بالك من `-1` لأن العد يبدأ من صفر!).",
        "ثانيا، النوتبوك بيدينا دالة عملية ممتازة `inspect_image()` تطبعلك في ثانية نوع المصفوفة، الأبعاد، عدد القنوات (`1 if image.ndim == 2 else image.shape[2]`)، إجمالي القيم `size`، والذاكرة بالبايت `nbytes`، وأصغر وأكبر ومتوسط قيمة. خلي الدالة دي في جيبك في كل نوتبوك تشتغل عليه."
      ],
      code: {
        lang: "python",
        caption: "إحداثيات الأركان ودالة inspect_image الشاملة (خلايا 32 و 34)",
        snippet: `def inspect_image(image, name="image"):
    ch = 1 if image.ndim == 2 else image.shape[2]
    print(f"--- {name} ---")
    print("Shape:", image.shape, "| ndim:", image.ndim, "| ch:", ch)
    print("dtype:", image.dtype, "| size:", image.size, "| nbytes:", image.nbytes)
    print(f"min={image.min()}, max={image.max()}, mean={image.mean():.2f}")

h, w = img_bgr.shape[:2]
top_left     = img_bgr[0, 0]
center       = img_bgr[h // 2, w // 2]
bottom_right = img_bgr[h - 1, w - 1]`
      },
      examTrap:
        "اوعى تكتب `img[h, w]` عشان تجيب آخر بكسل في الصورة! لأن الفهرسة تبدأ من `0` لحد `h - 1` ومن `0` لحد `w - 1`، فكتابة `img[h, w]` هترمي `IndexError` فورا."
    }
  ],
  flashcards: [
    {
      front: "ما هو ترتيب الأبعاد في `img.shape` لصورة ملونة في (`OpenCV / NumPy`)؟",
      back: "`(height, width, channels)` — أي الصفوف أولا، ثم الأعمدة، ثم عدد القنوات (عادة 3).",
      type: "تعريف",
      secondOrder: false,
      contextDependent: true
    },
    {
      front: "ما هو ترتيب القنوات اللونية الافتراضي عند قراءة صورة ملونة بـ `cv2.imread()`؟",
      back: "ترتيب (`BGR`): القناة 0 = أزرق (`Blue`)، القناة 1 = أخضر (`Green`)، القناة 2 = أحمر (`Red`).",
      type: "تعريف",
      secondOrder: false,
      contextDependent: false
    },
    {
      front: "ما الفرق بين `img.size` و `img.nbytes` في مصفوفة (`NumPy`)؟",
      back: "`img.size` هو إجمالي عدد القيم المخزنة (`H * W * C`)، بينما `img.nbytes` هو الحجم الفعلي بالبايت في الرام (`size * bytes_per_element`). يتساويان فقط مع `uint8` (1 بايت).",
      type: "مقارنة",
      secondOrder: false,
      contextDependent: true
    },
    {
      front: "ماذا يحدث لـ `shape` و `size` و `nbytes` عند تحويل صورة `uint8` إلى `float32`؟",
      back: "يفضل `shape` و `size` ثابتين تماما، بينما يتضاعف `nbytes` بالظبط **4 مرات** (من 1 بايت لـ 4 بايت لكل عنصر).",
      type: "تفكير عميق — Second-Order",
      secondOrder: true,
      contextDependent: false
    },
    {
      front: "ماذا يرجع `cv2.imread()` إذا كان مسار الملف غير موجود أو تالفا؟",
      back: "يرجع `None` بدون أن يرمي (`Exception`) تلقائيا؛ لذلك يجب التحقق بـ `if img is None:` قبل أي معالجة.",
      type: "تعريف",
      secondOrder: false,
      contextDependent: false
    },
    {
      front: "ما الفرق بين `cv2.IMREAD_COLOR` و `cv2.IMREAD_UNCHANGED` عند قراءة صورة `PNG` بها شفافية (`Alpha`)؟",
      back: "`IMREAD_COLOR` (`1`) يهمل قناة الـ Alpha ويرجع 3 قنوات `(H, W, 3)`، أما `IMREAD_UNCHANGED` (`-1`) فيحتفظ بها ويرجع 4 قنوات `(H, W, 4)` (`BGRA`).",
      type: "مقارنة",
      secondOrder: false,
      contextDependent: false
    },
    {
      front: "ماذا يحدث عند تنفيذ `np.array([250], dtype=np.uint8) + 10` في (`NumPy`)؟",
      back: "يحدث (`Wrap-around / Overflow`) بباقي القسمة على 256 فيكون الناتج **`4`** بدلا من `255`!",
      type: "حل مسائل",
      secondOrder: false,
      contextDependent: false
    },
    {
      front: "صورة `720 x 1280` ملونة تم تحويلها إلى (`Grayscale`)؛ بكم مرة يقل عدد القيم المخزنة؟",
      back: "يقل بالظبط **3 مرات**: من `720 * 1280 * 3 = 2,764,800` إلى `720 * 1280 = 921,600` قيمة.",
      type: "حل مسائل",
      secondOrder: false,
      contextDependent: false
    },
    {
      front: "هل صورتان لهما نفس الـ (`Spatial Resolution`) مثل `1920 x 1080` لهما بالضرورة نفس الحجم الفيزيائي في العرض أو الطباعة؟",
      back: "لا! الحجم الفيزيائي يعتمد على كثافة البكسلات (`PPI` للشاشات و `DPI` للطباعة)، وليس على عدد البكسلات وحده.",
      type: "تفكير عميق — Second-Order",
      secondOrder: true,
      contextDependent: true
    },
    {
      front: "ما الفرق بين كتابة النقطة `(x, y)` والفهرسة في مصفوفة الصورة `img[y, x]`؟",
      back: "في (`NumPy`) الفهرس الأول هو الصف `y` (يتحرك لأسفل) والثاني هو العمود `x` (يتحرك لليمين)، أي `img[row, col] = img[y, x]`.",
      type: "مقارنة",
      secondOrder: false,
      contextDependent: true
    },
    {
      front: "إذا قمت بتشغيل `roi = img[100:200, 50:150]` ثم `roi[:] = 0`، ماذا يحدث للصورة الأصلية `img`؟ ولماذا؟",
      back: "تتغير المنطقة المقابلة في `img` نفسها وتصبح سوداء، لأن الـ (`NumPy Slicing`) ينشئ (`View`) يشير لنفس الذاكرة وليس نسخة مستقلة (لتجنب ذلك نستخدم `.copy()`).",
      type: "تفكير عميق — Second-Order",
      secondOrder: true,
      contextDependent: false
    },
    {
      front: "إذا فصلت صورة `BGR` باستخدام `b, g, r = cv2.split(img)` ثم نفذت `cv2.merge((r, g, b))`، ما النتيجة؟",
      back: "لا تعود الصورة الأصلية كما هي، بل يتم تبديل قناتي الأحمر والأزرق مكان بعض (تصبح بترتيب `RGB` بدلا من `BGR`).",
      type: "تفكير عميق — Second-Order",
      secondOrder: true,
      contextDependent: false
    },
    {
      front: "ما وظيفة كل من `cv2.extractChannel(img, coi)` و `cv2.insertChannel(src, dst, coi)`؟",
      back: "`extractChannel` تستخرج قناة واحدة فقط (برقمها `coi`) بدون فصل باقي القنوات، و `insertChannel` تضع قناة جديدة مكان قناة محددة في الصورة الهدف.",
      type: "تعريف",
      secondOrder: false,
      contextDependent: false
    },
    {
      front: "كيف نصل لآخر بكسل في الركن السفلي الأيمن (`Bottom-Right`) لصورة أبعادها `(h, w, 3)`؟",
      back: "`img[h - 1, w - 1]` لأن الفهرسة صفرية (`Zero-based`) فتنتهي عند `h - 1` و `w - 1`.",
      type: "تطبيق",
      secondOrder: false,
      contextDependent: false
    },
    {
      front: "لماذا ظهرت وجوه الأشخاص باللون الأزرق عندما عرضت صورة قرأتها بـ `cv2.imread()` مباشرة داخل `plt.imshow()`؟",
      back: "لأن `cv2.imread()` تقرأ بترتيب `BGR` بينما `Matplotlib` تعرض بافتراض `RGB`، فتم تبديل الأحمر والأزرق. الحل: `cv2.cvtColor(img, cv2.COLOR_BGR2RGB)`.",
      type: "تفكير عميق — Second-Order",
      secondOrder: true,
      contextDependent: false
    },
    {
      front: "ما اللون الذي تمثله القيمة `[255, 255, 255]` و `[0, 0, 255]` في (`OpenCV BGR`)؟",
      back: "`[255, 255, 255]` هو الأبيض (في كل من `RGB` و `BGR`)، بينما `[0, 0, 255]` هو الأحمر الصافي في `BGR`.",
      type: "تطبيق",
      secondOrder: false,
      contextDependent: false
    },
    {
      front: "ما الطريقة الآمنة لإضافة `+20` على مصفوفة `uint8` بدون حدوث (`Wrap-around`)؟",
      back: "التحويل أولا لـ `np.int16` (أو `float32`)، ثم الجمع، ثم القص بـ `np.clip(..., 0, 255)`، وأخيرا الرجوع لـ `.astype(np.uint8)`.",
      type: "تطبيق",
      secondOrder: false,
      contextDependent: false
    }
  ],
  quiz: [
    {
      q: "إذا طبعت `img.shape` لصورة ملونة في (`OpenCV`) فكان الناتج `(720, 1280, 3)`، فما هو عرض الصورة (`Width`) وارتفاعها (`Height`)؟",
      type: "mcq",
      options: [
        "العرض 720 والارتفاع 1280",
        "العرض 1280 والارتفاع 720",
        "العرض 1280 والارتفاع 3",
        "العرض 3 والارتفاع 720"
      ],
      correct: 1,
      explanation:
        "في (`NumPy`) ترتيب `shape` هو دائما `(height, width, channels)`؛ إذن الارتفاع `720` صف والعرض `1280` عمود."
    },
    {
      q: "ما ناتج تنفيذ السطر التالي في بايثون: `np.array([250], dtype=np.uint8) + np.uint8(10)`؟",
      type: "mcq",
      options: ["[260]", "[255]", "[4]", "يرمي OverflowError"],
      correct: 2,
      explanation:
        "حسابات (`NumPy`) على `uint8` تعمل التفاف (`Wrap-around`) بباقي القسمة على 256: `(250 + 10) % 256 = 4`."
    },
    {
      q: "صورة ملونة أبعادها `(480, 640, 3)` ونوعها `uint8` تم تحويلها إلى `float32`. ماذا يحدث لكل من `size` و `nbytes`؟",
      type: "mcq",
      options: [
        "كلاهما يتضاعف 4 مرات",
        "`size` يظل `921,600` و `nbytes` يتضاعف 4 مرات ليصبح `3,686,400`",
        "`size` يقل للثلث و `nbytes` يظل ثابتا",
        "كلاهما يظل ثابتا تماما"
      ],
      correct: 1,
      explanation:
        "`size` يمثل عدد العناصر (`480 * 640 * 3 = 921,600`) ولا يتغير بتغيير الـ `dtype`، أما `nbytes` فيضرب عدد العناصر في حجم النوع بالبايت (4 بايت للـ `float32`)."
    },
    {
      q: "إذا قمت بفصل قنوات صورة `BGR` بـ `b, g, r = cv2.split(img)` ثم نفذت `out = cv2.merge((r, g, b))`، فإن `out` تطابق الصورة الأصلية `img` تماما.",
      type: "tf",
      options: ["صح (`True`)", "خطأ (`False`)"],
      correct: 1,
      explanation:
        "خطأ! تمرير `(r, g, b)` يبدل قناتي الأحمر والأزرق مكان بعض؛ لاستعادة الصورة الأصلية يجب التجميع بنفس ترتيب `BGR` أي `cv2.merge((b, g, r))`."
    },
    {
      q: "أي من الـ (`Flags`) التالية في `cv2.imread()` يحتفظ بقناة الشفافية (`Alpha Channel`) عند قراءة صورة `PNG`؟",
      type: "mcq",
      options: [
        "`cv2.IMREAD_COLOR`",
        "`cv2.IMREAD_GRAYSCALE`",
        "`cv2.IMREAD_UNCHANGED`",
        "`cv2.IMREAD_REDUCED_COLOR_2`"
      ],
      correct: 2,
      explanation:
        "`cv2.IMREAD_UNCHANGED` (قيمته `-1`) يقرأ الصورة بجميع قنواتها الأصلية بما فيها قناة الـ Alpha لتعود بشكل `(H, W, 4)`."
    },
    {
      q: "عند تحويل صورة ملونة أبعادها `(720, 1280, 3)` إلى (`Grayscale`) بـ `cv2.COLOR_BGR2GRAY`، كم يصبح عدد القيم المخزنة (`gray.size`)؟",
      type: "mcq",
      options: [
        "`2,764,800` (لا يتغير)",
        "`1,843,200` (يقل بمقدار الثلث)",
        "`921,600` (يقل 3 مرات بالظبط)",
        "`720` فقط"
      ],
      correct: 2,
      explanation:
        "الصورة الرمادية لها قناة واحدة `(720, 1280)`، إذن `720 * 1280 = 921,600` قيمة، وهو ثلث عدد قيم الصورة الملونة (`2,764,800 / 3`)."
    },
    {
      q: "صورتان رقميتان لهما نفس الـ (`Spatial Resolution`) وهو `1280 x 720` بكسل يجب أن يكون لهما نفس الحجم الفيزيائي على الشاشة أو عند الطباعة.",
      type: "tf",
      options: ["صح (`True`)", "خطأ (`False`)"],
      correct: 1,
      explanation:
        "خطأ! الدقة المكانية تعني عدد البكسلات فقط، بينما الحجم الفيزيائي يعتمد على كثافة البكسلات (`PPI` للشاشة أو `DPI` للطباعة)."
    },
    {
      q: "في مصفوفة صورة `img`، إذا كتبنا `val = img[100, 200]`، فماذا يمثل الرقمان `100` و `200`؟",
      type: "mcq",
      options: [
        "`x = 100` (عمود) و `y = 200` (صف)",
        "`y = 100` (صف / رأسي) و `x = 200` (عمود / أفقي)",
        "عرض 100 وارتفاع 200",
        "القناة 100 والعمود 200"
      ],
      correct: 1,
      explanation:
        "في (`NumPy`) الفهرس الأول دائما هو الصف `y` (الاتجاه الرأسي لأسفل) والثاني هو العمود `x` (الاتجاه الأفقي لليمين)."
    },
    {
      q: "ما ناتج تنفيذ الكود التالي على صورة ملونة `img` مملوءة بالقيمة `100`؟\n`roi = img[10:50, 10:50]`\n`roi[:, :, 0] = 0`\n`print(img[20, 20, 0])`",
      type: "mcq",
      options: ["`100`", "`0`", "`255`", "يرمي خطأ برمجي"],
      correct: 1,
      explanation:
        "لأن `roi` عبارة عن (`View`) على نفس ذاكرة `img`، فتصفير القناة 0 داخل `roi` يعدل مباشرة في `img` نفسها عند `[20, 20, 0]` فيصبح `0`."
    },
    {
      q: "إذا نفذنا `img[50, 60] = [0, 0, 255]` على صورة `OpenCV` ملونة ثم عرضناها بشكل صحيح بعد التحويل لـ `RGB`، ما لون هذا البكسل؟",
      type: "mcq",
      options: ["أزرق صافي", "أخضر صافي", "أحمر صافي", "أبيض"],
      correct: 2,
      explanation:
        "في ترتيب `BGR` الخاص بـ (`OpenCV`)، القناة 0 (أزرق) = 0، القناة 1 (أخضر) = 0، القناة 2 (أحمر) = 255 -> إذن اللون أحمر صافي."
    },
    {
      q: "أي دالة في (`OpenCV`) تُستخدم لاستبدال قناة واحدة فقط داخل صورة دون الحاجة لتفكيك وإعادة دمج كل القنوات؟",
      type: "mcq",
      options: [
        "`cv2.split()`",
        "`cv2.insertChannel()`",
        "`cv2.cvtColor()`",
        "`cv2.imencode()`"
      ],
      correct: 1,
      explanation:
        "`cv2.insertChannel(src, dst, coi)` تُدخل قناة واحدة مباشرة في الموقع `coi` داخل الصورة الهدف، ومقابلها لاستخراج قناة واحدة هو `cv2.extractChannel()`."
    },
    {
      q: "القيمة `[255, 255, 255]` تمثل اللون الأبيض في كل من (`RGB`) و (`BGR`) على حد سواء.",
      type: "tf",
      options: ["صح (`True`)", "خطأ (`False`)"],
      correct: 0,
      explanation:
        "صح! لأن القنوات الثلاثة متساوية عند أقصى شدة (`255`)، فتبديل ترتيب الأزرق والأحمر لا يغير اللون الأبيض (وكذلك الأسود `[0, 0, 0]` وأي درجة رمادي متساوية القنوات)."
    }
  ]
});

window.COURSE_DATA.modules.push({
  id: "section-2",
  type: "section",
  order: 2,
  shortLabel: "سكشن 2",
  title: "Section 2: Geometric Transforms, Drawing, HSV & Augmentation",
  arabicTitle: "التحويلات الهندسية والرسم وفضاء HSV وتوسيع البيانات",
  sourceFiles: ["Computer_Vision_section_2.ipynb (73 خلية)"],
  totalSourceSlides: 16,
  overview:
    "بعد ما ثبتنا في سكشن 1 إزاي نتعامل مع الصورة كمصفوفة (`NumPy`)، النهارده في سكشن 2 هنبدأ نحرك الصورة ونشكلها ونتحكم في ألوانها بذكاء! هنتعلم الـ 6 أجزاء الأساسية في النوتبوك (73 خلية): التحويلات الهندسية (`Resize`, `Crop`, `Flip`, `Rotate`, `Translation`, `Affine`)، الرسم والتعليق (`Drawing & Annotation`)، فضاء ألوان (`HSV`) وعزل الأجسام بالـ (`Color Masking`)، ثم توسيع البيانات (`Data Augmentation`) وأخيرا أهم قاعدة هندسية في مشاريع الـ (`Object Detection`): إزاي تحافظ على إحداثيات الـ (`Bounding Boxes`) متزامنة مع الصورة بعد أي تحويل!",
  workExample:
    "في أي (`Training Pipeline`) لموديل اكتشاف أجسام زي (`YOLO`) أو (`Faster R-CNN`)، أنت بتبني مرحلة (`Data Augmentation`) بتطبق (`Random Crop`) و (`Horizontal Flip`) و (`Brightness/Contrast`) و (`Hue Shift`) أونلاين أثناء التدريب عشان الموديل ميحفظش الصور (`Overfitting`)؛ وفي نفس اللحظة لازم تحدث الـ (`Bounding Box`) بتاع كل جسم بنفس التحويل الهندسي، وتقفل الـ (`Horizontal Flip`) تماما لو شغال على (`OCR`) أو إشارات مرور!",
  keyTakeaways: [
    "في `cv2.resize()` و `cv2.warpAffine()` الأبعاد `dsize` بتتكتب `(width, height)` عكس `img.shape` اللي بتكون `(height, width)`.",
    "في `cv2.flip()`: `1` أفقي (`Horizontal`)، `0` رأسي (`Vertical`)، و `-1` الاثنين معا؛ والقلب الأفقي مضر لمهام زي إشارات المرور والنصوص والأرقام.",
    "الفرق الجوهري بين `BORDER_REFLECT` (`dcba|abcd|dcba` يكرر بكسل الحافة) و `BORDER_REFLECT_101` (`dcb|abcd|cba` بدون تكرار وهو الافتراضي في `OpenCV`).",
    "دوال الرسم (`rectangle`, `circle`, `polylines`, `putText`) تعدل الصورة في مكانها (`In-place`) وتُعد (`Annotation / Visualization`) وليست (`Data Augmentation`)؛ و `polylines` تتطلب `dtype=np.int32`.",
    "اللون السيان (`Cyan = (255, 255, 0)`) هو قيمة لون داخل `BGR` وليس فضاء ألوان (`Color Space`)! أما `HSV` فهو فضاء ألوان يفصل نوع اللون `Hue (0..179)` عن التشبع `S` والإضاءة `V` (`0..255`).",
    "في (`Hue Shift`) لازم نحول لـ `np.int16` قبل الجمع ثم نأخذ `% 180`، وفي (`Horizontal Flip`) للـ (`Object Detection`) لازم نحدث الصندوق لـ `(W - x2, y1, W - x1, y2)`."
  ],
  slides: [
    {
      slideNum: "عملي 1",
      title: "تجهيز البيئة وبناء الصورة التعليمية ودالة العرض (`Cells 1-5`)",
      tag: "كود",
      callback:
        "بناء مباشر على سكشن 1 (`Section 1`): هنا مش هنعيد `imread` ولا `dtype`، وهنستخدم على طول دالة مساعدة `show_bgr()` بتحول لـ `RGB` قبل العرض بـ `Matplotlib`.",
      summary:
        "إنشاء صورة تعليمية مقاس `(400, 600, 3)` مرسوم عليها أشكال بألوان `BGR` أساسية (أزرق، أخضر، أحمر) ونص، لتجربة كل تحويلات السكشن عليها.",
      explanation: [
        "أول 5 خلايا في النوتبوك بتجهز لنا لوحة تجارب نضيفة تشتغل على (`Colab`) فورا من غير ما تحتاج ترفع صور: مصفوفة `400 x 600 x 3` لون خلفيتها رمادي فاتح (`240`)، عليها مربع أزرق، دايرة خضرا، مستطيل أحمر، وكلمة `OpenCV` تحت.",
        "وبدل ما نكرر سطور `cv2.cvtColor(..., cv2.COLOR_BGR2RGB)` مع كل رسمة، بنعمل دالة `show_bgr()` تلف العرض كله بشكل مرتب وتلغي المحاور (`axis('off')`)."
      ],
      code: {
        lang: "python",
        caption: "بناء الصورة التعليمية ودالة العرض الصحيحة (خلايا 4 و 5)",
        snippet: `import cv2, numpy as np, matplotlib.pyplot as plt

h, w = 400, 600
img = np.ones((h, w, 3), dtype=np.uint8) * 240
cv2.rectangle(img, (50, 60), (250, 260), (255, 0, 0), -1)    # Blue
cv2.circle(img, (430, 160), 90, (0, 255, 0), -1)             # Green
cv2.rectangle(img, (280, 280), (520, 350), (0, 0, 255), -1)  # Red
cv2.putText(img, "OpenCV", (55, 390), cv2.FONT_HERSHEY_SIMPLEX, 1.2, (0, 0, 0), 2)

def show_bgr(image, title="Image"):
    plt.imshow(cv2.cvtColor(image, cv2.COLOR_BGR2RGB))
    plt.title(title); plt.axis("off"); plt.show()`
      }
    },
    {
      slideNum: "عملي 2",
      title: "تغيير الحجم (`cv2.resize`) وطرق الـ Interpolation وفخ `(W, H)` (`Cells 6-11`)",
      tag: "كود",
      callback:
        "في محاضرة 2 (`Chapter 2`) شرحنا نظريا الـ (`Interpolation`: `Nearest`, `Bilinear`, `Bicubic`)؛ هنا بنشوف اختيارهم العملي في `cv2.resize()` ومتى نستخدم كل طريقة.",
      summary:
        "`cv2.resize()` تغير أبعاد الصورة إما بمقاس محدد `dsize=(W, H)` أو بمعاملات تكبير `fx, fy`، واختيار طريقة الـ (`Interpolation`) يعتمد على هل بتصغر ولا بتكبر ولا بتتعامل مع (`Masks`).",
      explanation: [
        "نبدأ الجزء الأول: التحويلات الهندسية (`Geometric Transformations`)، وأول وأشهر عملية هي تغيير الحجم `cv2.resize(src, dsize, fx, fy, interpolation)`. قدامك طريقتين: إما تديها مقاس محدد زي `(300, 200)` — وركز جدا إن `300` هو العرض `W` و `200` هو الارتفاع `H` فالناتج `shape` بيبقى `(200, 300, 3)`! — أو تديها `dsize=None` مع معاملات ضرب زي `fx=1.5, fy=1.5`.",
        "وفيه خدعة بصرية في خلية 9 دايما الطلبة تسأل فيها: ليه لما صغرنا الصورة لـ `300 x 200` وعرضناها بـ `plt.imshow()` طلعت على الشاشة بنفس حجم الصورة الأصلية؟ لأن `Matplotlib` بيمط أي صورة عشان تملى الـ `figsize`! فدائما تأكد من الحجم الحقيقي بطباعة `img.shape` مش بعينك."
      ],
      table: {
        headers: ["طريقة الـ (`Interpolation`)", "الاستخدام المثالي", "السبب"],
        rows: [
          ["`cv2.INTER_AREA`", "التصغير (`Downsampling / Shrinking`)", "يعمل متوسط لمنطقة البكسلات فيمنع التكسير والـ Aliasing"],
          ["`cv2.INTER_LINEAR`", "التكبير السريع والاستخدام العام", "توازن ممتاز بين السرعة والنعومة (الافتراضي)"],
          ["`cv2.INTER_CUBIC`", "التكبير الناعم (`Upsampling`)", "أدق وأنعم من Linear لكنه أبطأ"],
          ["`cv2.INTER_LANCZOS4`", "أعلى جودة لتغيير الحجم", "دقة عالية جدا لكنه الأبطأ حسابيا"],
          ["`cv2.INTER_NEAREST`", "ماسكات التقسيم (`Segmentation Masks`)", "يحافظ على أرقام الكلاسات (0, 1, 2) بدون خلق أرقام كسرية"]
        ]
      },
      code: {
        lang: "python",
        caption: "التصغير بـ INTER_AREA والتكبير بمعامل fx/fy (خلايا 8 و 10)",
        snippet: `# Exact output size: dsize = (width, height)!
small = cv2.resize(img, (300, 200), interpolation=cv2.INTER_AREA)
print("small.shape:", small.shape)   # (200, 300, 3)

# Scale factors with dsize=None
larger = cv2.resize(img, None, fx=1.5, fy=1.5,
                    interpolation=cv2.INTER_LINEAR)
print("larger.shape:", larger.shape) # (600, 900, 3)`
      },
      examTrap:
        "أشهر فخ في الكورس كله: لو كتبت `cv2.resize(img, (300, 200))` فالـ `shape` الناتج هو **`(200, 300, 3)`** وليس `(300, 200, 3)` لأن `dsize=(W, H)` عكس `shape=(H, W)`! وكمان اوعى تستخدم `INTER_LINEAR` على (`Segmentation Mask`) لأنه هيخلق قيم غلط بين الكلاسات؛ استخدم `INTER_NEAREST`."
    },
    {
      slideNum: "عملي 3",
      title: "القص وتحديد منطقة الاهتمام (`Crop / ROI`) (`Cells 12-15`)",
      tag: "تطبيق",
      callback:
        "شفنا فكرة الـ (`ROI Slicing`) في سلايد 12 من سكشن 1 (`Section 1`)؛ هنا بنفرق بوضوح بين القص (`Cropping`) وتغيير الحجم (`Resizing`).",
      summary:
        "القص المستطيل لا يحتاج دالة في (`OpenCV`) بل يتم مباشرة بـ `roi = img[y1:y2, x1:x2]` لاختيار جزء معين من الصورة، بخلاف الـ `Resize` الذي يغير أبعاد الصورة كلها.",
      explanation: [
        "ناس كتير بتدور على دالة اسمها `cv2.crop()` ومبتلاقيهاش! لأن ببساطة الصورة مصفوفة (`NumPy`)، فالمستطيل اللي عايز تقصه بتاخده مباشرة بـ `roi = img[y1:y2, x1:x2]`. مثال خلية 13: `img[50:270, 40:270]` بيدينا `ROI` ارتفاعه `220` (`270 - 50`) وعرضه `230` (`270 - 40`).",
        "إيه الفرق الجوهري (Q2) بين (`Crop`) و (`Resize`)؟ الـ (`Crop`) بيقتطع منطقة محددة من الصورة (عشان تركز على جسم واحد، توفر حسابات، أو تعزل خلفية)، بينما الـ (`Resize`) بيحافظ على محتوى الصورة كله لكن بيغير أبعادها عشان تناسب مقاس مدخلات الموديل."
      ],
      code: {
        lang: "python",
        caption: "قص منطقتين مختلفتين ROI بـ NumPy slicing (خلايا 13 و 14)",
        snippet: `roi1 = img[50:270, 40:270]    # shape: (220, 230, 3)
roi2 = img[100:330, 250:560]  # shape: (230, 310, 3)

# Use .copy() if you plan to edit roi without touching img
roi1_safe = roi1.copy()
print("ROI1 shape:", roi1.shape)`
      },
      points: [
        "لا توجد دالة باسم `cv2.crop()` للقص المستطيل العادي؛ نستخدم `img[y1:y2, x1:x2]`.",
        "القص في أصله تحويل (`Transformation`)، ويصبح توسيع بيانات (`Augmentation`) لما نستخدمه عن قصد لتوليد عينات تدريب إضافية."
      ]
    },
    {
      slideNum: "عملي 4",
      title: "قلب الصورة (`cv2.flip`) ومتى يدمر المهمة؟ (`Cells 16-17, 56-57`)",
      tag: "مقارنة",
      summary:
        "`cv2.flip(img, flipCode)` تقلب الصورة أفقيا (`1`) أو رأسيا (`0`) أو في الاتجاهين (`-1`)، لكن القلب الأفقي ليس آمنا لكل المهام ويدمر المعنى في النصوص وإشارات المرور.",
      explanation: [
        "دالة `cv2.flip(src, flipCode)` من أسرع وأشهر الدوال في الـ (`Data Augmentation`). ركز جدا في أكوادها الثلاثة لأن نص الطلبة بتعكس بين `0` و `1`: `flipCode = 1` يعني قلب أفقي (`Horizontal Flip`: يمين <-> شمال زي المراية)، `flipCode = 0` يعني قلب رأسي (`Vertical Flip`: فوق <-> تحت)، و `flipCode = -1` يعني الاثنين معا (اللي بيكافئ دوران 180 درجة!).",
        "بس استنى يا هندسة! هل ينفع نحط (`Horizontal Flip`) في أي موديل وخلاص؟ لأ طبعا! (سؤال Q4 المشهور). لو بتدرب موديل لسيارة ذاتية القيادة وقلبت إشارة `Turn Left` هتبقى `Turn Right` والليبل بتاعها لسه مكتوب `Turn Left` — كده أنت بتسمم الموديل! ونفس الكلام مع الحروف والأرقام (`b` بتبقى `d`، و `2` بتتشقلب) والصور الطبية اللي فيها اتجاه تشريحي غير متماثل."
      ],
      table: {
        headers: ["قيمة `flipCode`", "نوع القلب", "المعنى الهندسي"],
        rows: [
          ["`1` (أو أي موجب)", "أفقي (`Horizontal`)", "يمين <-> شمال (عكس حول المحور الرأسي)"],
          ["`0`", "رأسي (`Vertical`)", "فوق <-> تحت (عكس حول المحور الأفقي)"],
          ["`-1` (أو أي سالب)", "الاثنين معا (`Both`)", "أفقي + رأسي (يكافئ دوران 180 درجة)"]
        ]
      },
      code: {
        lang: "python",
        caption: "تطبيق أوضاع cv2.flip الثلاثة (خلية 17)",
        snippet: `horizontal = cv2.flip(img, 1)   # Left <-> Right
vertical   = cv2.flip(img, 0)   # Top  <-> Bottom
both       = cv2.flip(img, -1)  # Both axes (180 deg)`
      },
      examTrap:
        "فخان في سؤال واحد: (1) `flipCode = 1` هو الأفقي مش `0`! (2) الـ (`Horizontal Flip`) **غير آمن** تلقائيا في إشارات المرور، النصوص والأرقام (`OCR`)، والصور الطبية ذات الاتجاه غير المتماثل."
    },
    {
      slideNum: "عملي 5",
      title: "الدوران السريع بزاوية 90 / 180 / 270 (`cv2.rotate`) (`Cells 18-19`)",
      tag: "كود",
      summary:
        "`cv2.rotate()` تنفذ دورات مضاعفات 90 درجة بدقة تامة بدون فقدان جودة (`No Interpolation Loss`) وبدون الحاجة لبناء مصفوفة دوران.",
      explanation: [
        "لو عايز تلف الصورة 90 درجة مع عقارب الساعة أو عكسها أو 180 درجة، متوجعش دماغك بمصفوفات `warpAffine`! استخدم `cv2.rotate()` مباشرة.",
        "الجميل في `cv2.rotate()` إنها بتعيد ترتيب البكسلات بالظبط بدون أي (`Interpolation`)، يعني مفيش أي طمس (`Blur`) أو فقدان تفاصيل، وكمان بتبدل الـ `H` و `W` أوتوماتيك في حالتي 90 و 270 درجة (يعني `400 x 600` بتبقى `600 x 400`)."
      ],
      code: {
        lang: "python",
        caption: "الدوران الدقيق بمضاعفات 90 درجة (خلية 19)",
        snippet: `rot90  = cv2.rotate(img, cv2.ROTATE_90_CLOCKWISE)
rot180 = cv2.rotate(img, cv2.ROTATE_180)
rot270 = cv2.rotate(img, cv2.ROTATE_90_COUNTERCLOCKWISE)

print("Original:", img.shape, "-> rot90:", rot90.shape)`
      },
      points: [
        "تقبل 3 أكواد فقط: `ROTATE_90_CLOCKWISE`، `ROTATE_180`، `ROTATE_90_COUNTERCLOCKWISE`.",
        "عكس `warpAffine`، لا تترك فراغات سوداء في الأركان ولا تفقد جودة بـ (`Interpolation`)."
      ]
    },
    {
      slideNum: "عملي 6",
      title: "الدوران بأي زاوية (`getRotationMatrix2D` + `warpAffine`) (`Cells 20-21`)",
      tag: "رياضيات",
      summary:
        "للدوران بأي زاوية حرة مثل `30` درجة نكوّن مصفوفة أفينية `2x3` بـ `cv2.getRotationMatrix2D(center, angle, scale)` ثم نطبقها بـ `cv2.warpAffine()`.",
      explanation: [
        "طيب افرض عايز تلف الصورة بزاوية `30` درجة أو `-15` درجة؟ هنا بندخل على التحويل الأفيني (`Affine Transformation`) على خطوتين: أولا، بنستدعي `cv2.getRotationMatrix2D(center, angle, scale)` فتجهز لنا مصفوفة `2 x 3` فيها قيم الـ `cos` والـ `sin` والإزاحة اللازمة عشان الدوران يحصل حوالين المركز `center = (w // 2, h // 2)`.",
        "ثانيا، ندي المصفوفة دي لـ `cv2.warpAffine(img, M, (w, h), flags, borderMode, borderValue)` عشان تحسب مواقع البكسلات الجديدة. لاحظ إن الزاوية الموجبة في (`OpenCV`) بتلف **عكس عقارب الساعة** (`Counter-Clockwise`)، وإن `dsize` هنا برضه `(width, height)`!"
      ],
      formula: "M = [[alpha, beta, (1-alpha)*cx - beta*cy], [-beta, alpha, beta*cx + (1-alpha)*cy]],  alpha = scale*cos(theta), beta = scale*sin(theta)",
      code: {
        lang: "python",
        caption: "دوران الصورة 30 درجة حول المركز (خلية 21)",
        snippet: `h, w = img.shape[:2]
center = (w // 2, h // 2)
M = cv2.getRotationMatrix2D(center, angle=30, scale=1.0)

rotated30 = cv2.warpAffine(
    img, M, (w, h),
    flags=cv2.INTER_LINEAR,
    borderMode=cv2.BORDER_CONSTANT,
    borderValue=(240, 240, 240)
)`
      },
      examTrap:
        "خلي بالك من حاجتين: `center` يُكتب `(x, y) = (w // 2, h // 2)`، و `dsize` في `warpAffine` يُكتب `(w, h)` مش `(h, w)`! ولو ما حددتش `borderValue` مع `BORDER_CONSTANT`، الأركان الفاضية هتتملي أسود `(0, 0, 0)` افتراضيا."
    },
    {
      slideNum: "عملي 7",
      title: "معالجة الحواف (`borderMode`) وفخ `REFLECT` ضد `REFLECT_101` (`Cells 22-23`)",
      tag: "مقارنة",
      callback:
        "أنماط معالجة الحواف دي هي نفسها بالظبط اللي هنحتاجها تاني في سكشن 3 و 4 لما نطبق الفلاتر (`Blur / filter2D`) عند أطراف الصورة!",
      summary:
        "`borderMode` يحدد كيف نملأ المناطق الفارغة خارج حدود الصورة بعد الدوران أو الإزاحة؛ والفرق الدقيق بين `BORDER_REFLECT` و `BORDER_REFLECT_101` من أهم تريكات الامتحان.",
      explanation: [
        "لما تلف أو تزيح صورة، بيظهر في الأطراف فراغات كانت بره الصورة الأصلية. هنا بييجي دور `borderMode` (سؤال Q9): بيقول لـ (`OpenCV`) تملى الفراغات دي إزاي؟ هل بلون ثابت (`CONSTANT`)، ولا تكرر آخر بكسل (`REPLICATE`)، ولا تعكس الصورة كأنها مراية (`REFLECT` / `REFLECT_101`)، ولا تلف الصورة من الناحية التانية (`WRAP`)؟",
        "وركز هنا جدا في الفرق الدقيق بين `BORDER_REFLECT` و `BORDER_REFLECT_101` (التصحيح المهم على الملخص!): لو صف البكسلات الأصلي هو `abcd`، فـ `BORDER_REFLECT` **بيكرر** بكسل الحافة `a` و `d` فيطلع `dcba|abcd|dcba`. أما `BORDER_REFLECT_101` (وهو الافتراضي `BORDER_DEFAULT` في `OpenCV`) فبيعكس **من غير ما يكرر** بكسل الحافة نفسه فيطلع `dcb|abcd|cba`، وده بيدي انعكاس أنعم بكتير."
      ],
      table: {
        headers: ["الـ `borderMode`", "النمط على صف أصلي `abcd`", "الشرح السريع"],
        rows: [
          ["`cv2.BORDER_CONSTANT`", "`iiii|abcd|iiii`", "لون ثابت يُحدد بـ `borderValue` (مثل `(0,0,255)` أحمر)"],
          ["`cv2.BORDER_REPLICATE`", "`aaaa|abcd|dddd`", "يكرر بكسل الحافة كما هو"],
          ["`cv2.BORDER_REFLECT`", "`dcba|abcd|dcba`", "يعكس الصورة مع تكرار بكسل الحافة (`a`, `d`)"],
          ["`cv2.BORDER_REFLECT_101`", "`dcb|abcd|cba`", "يعكس بدون تكرار بكسل الحافة (الافتراضي `BORDER_DEFAULT`)"],
          ["`cv2.BORDER_WRAP`", "`abcd|abcd|abcd`", "يلف الصورة من الطرف المقابل كأنها حلقة (`Torus`)"]
        ]
      },
      code: {
        lang: "python",
        caption: "تجربة كل أوضاع borderMode مع warpAffine (خلية 23)",
        snippet: `modes = [
    ("CONSTANT",    cv2.BORDER_CONSTANT),
    ("REPLICATE",   cv2.BORDER_REPLICATE),
    ("REFLECT",     cv2.BORDER_REFLECT),
    ("REFLECT_101", cv2.BORDER_REFLECT_101),
    ("WRAP",        cv2.BORDER_WRAP),
]
for name, mode in modes:
    out = cv2.warpAffine(img, M, (w, h), borderMode=mode, borderValue=(0, 0, 0))`
      },
      examTrap:
        "تصحيح مهم جدا: اوعى تخلط بين `BORDER_REFLECT` و `BORDER_REFLECT_101`! `REFLECT` بيكرر الحافة (`dcba|abcd|dcba`)، أما `REFLECT_101` (الافتراضي في `OpenCV`) لا يكرر الحافة (`dcb|abcd|cba`). وكمان `borderValue` لا يعمل إلا مع `BORDER_CONSTANT` فقط."
    },
    {
      slideNum: "عملي 8",
      title: "الإزاحة (`Translation`) ومصفوفة `M_trans` (`Cells 24-25, 60-61`)",
      tag: "رياضيات",
      summary:
        "الإزاحة تحرك الصورة أفقيا بمقدار `tx` ورأسيا بمقدار `ty` باستخدام مصفوفة `2 x 3` من نوع `np.float32` تُمرر لـ `cv2.warpAffine()`.",
      explanation: [
        "عشان تزيح الصورة كلها يمين أو شمال أو فوق أو تحت، بتبني مصفوفة تحويل `2 x 3` بسيطة جدا: الصف الأول `[1, 0, tx]` والصف الثاني `[0, 1, ty]`. ولما تطبقها على أي نقطة `(x, y)`، بتطلع `(x' = x + tx, y' = y + ty)`.",
        "خد بالك من إشارات `tx` و `ty` ومن نوع المصفوفة: `tx` الموجب يحرك الصورة **لليمين** والسالب للشمال؛ و `ty` الموجب يحرك الصورة **لتحت** (لأن محور `y` بيزيد لتحت في الصور!) والسالب لفوق. ولازم المصفوفة تكون `np.float32` (أو `float64`) وإلا `cv2.warpAffine()` هترمي خطأ!"
      ],
      formula: "M_trans = [[1, 0, tx], [0, 1, ty]]  (dtype = np.float32)  ->  x' = x + tx,  y' = y + ty",
      code: {
        lang: "python",
        caption: "بناء مصفوفة الإزاحة وتطبيقها بـ warpAffine (خلايا 25 و 61)",
        snippet: `h, w = img.shape[:2]
tx, ty = 80, 40   # +80 right, +40 down

M_trans = np.float32([
    [1, 0, tx],
    [0, 1, ty]
])
translated = cv2.warpAffine(
    img, M_trans, (w, h),
    borderMode=cv2.BORDER_REFLECT_101
)`
      },
      examTrap:
        "انتبه لثلاث حاجات في الامتحان: (1) نكتب المصفوفة بأقواس مربعة `[ ]` وليس خطوط محدد `| |`؛ (2) لازم تكون `np.float32` وليس `int`؛ (3) `ty = +40` يحرك الصورة **لأسفل** وليس لأعلى!"
    },
    {
      slideNum: "عملي 9",
      title: "الرسم الأساسي: الخط والمستطيل والدائرة والقطع الناقص (`Cells 26-34`)",
      tag: "تطبيق",
      summary:
        "دوال الرسم (`line`, `rectangle`, `circle`, `ellipse`) ترسم مباشرة على الصورة (`In-place`) بإحداثيات `(x, y)` وألوان `BGR`، و `cv2.FILLED` (`-1`) تملأ الشكل.",
      explanation: [
        "ننتقل للجزء الثاني: الرسم والتعليق (`Drawing & Annotation`). في الشغل العملي بنحتاج نرسم (`Bounding Boxes`) حول الأجسام المكتشفة أو نعلّم على نقاط أو (`ROIs`). أول عادة صحية هنا: اعمل `draw = img.copy()` قبل ما ترسم لأن دوال الرسم في (`OpenCV`) بتعدل المصفوفة نفسها في مكانها (`In-place`)!",
        "تاني قاعدة: كل النقط والمراكز هنا بتتكتب `(x, y)`، والألوان بترتيب `(B, G, R)`. لو أديت `thickness` رقم موجب بيرسم الإطار الخارجي بس، ولو أديته `-1` أو `cv2.FILLED` بيلوّن الشكل كله من جوه (في `rectangle`, `circle`, `ellipse`). واستخدام `cv2.LINE_AA` بيعمل (`Anti-Aliasing`) فبيخلي الخطوط المائلة والمنحنيات ناعمة من غير درجات سلم."
      ],
      code: {
        lang: "python",
        caption: "رسم خط ومستطيل ودائرة وقطع ناقص على نسخة من الصورة (خلايا 28-34)",
        snippet: `draw = img.copy()

cv2.line(draw, (20, 20), (570, 20), (255, 255, 0), 5, cv2.LINE_AA)
cv2.rectangle(draw, (30, 30), (220, 180), (255, 255, 0), 4)
cv2.rectangle(draw, (300, 50), (550, 120), (0, 128, 255), cv2.FILLED)
cv2.circle(draw, (150, 150), 60, (255, 255, 0), 4)
cv2.circle(draw, (450, 150), 50, (0, 0, 0), cv2.FILLED)
cv2.ellipse(draw, (180, 180), (100, 50), 30, 0, 360, (255, 255, 0), 3)`
      },
      examTrap:
        "سؤال صح/غلط مشهور جدا (Q8): هل رسم مستطيل أو دائرة أو نص على الصورة (`cv2.rectangle`, `cv2.putText`) يُعد (`Image Augmentation`)؟ الإجابة: **خطأ (`False`)!** الرسم هو (`Annotation / Visualization`) فقط، ولا يولّد عينات تدريب واقعية جديدة."
    },
    {
      slideNum: "عملي 10",
      title: "رسم المضلعات (`cv2.polylines`) وإضافة النصوص (`cv2.putText`) (`Cells 35-38`)",
      tag: "كود",
      summary:
        "`cv2.polylines()` تتطلب مصفوفة نقاط بنوع `np.int32` داخل قائمة `[pts]`، و `cv2.putText()` تفصل بين عائلة الخط (`fontFace`) وحجمه (`fontScale`) وسُمك الحرف (`thickness`).",
      explanation: [
        "لما تحب ترسم مضلع له أي عدد من الرؤوس (مثلث، خماسي، حدود منطقة عبور مشاة) بنستخدم `cv2.polylines(draw, [points], isClosed, color, thickness)`. لاحظ تفصيلتين لو نسيتهم الكود هيضرب: مصفوفة النقاط لازم يكون نوعها **`dtype=np.int32`**، ولازم تمررها جوه قائمة `[points]` حتى لو مضلع واحد. و `isClosed=True` بتوصل آخر نقطة بأول نقطة.",
        "أما `cv2.putText()` فبتكتب نص على الصورة عند نقطة البداية `org` (الركن السفلي الأيسر للنص!). ركز في الفرق بين `fontScale` و `thickness`: الـ `fontScale` بيكبر طول وعرض الحرف كله، أما `thickness` فبيزود تخانة الخط اللي مرسوم بيه الحرف من غير ما يكبر طوله؛ فلو كبرت `thickness` أوي مع `fontScale` صغير، الفراغات جوه حروف زي `o` و `e` هتتسد ومش هتتقري! ودايما اختار `cv2.LINE_AA` عشان النص يطلع ناعم."
      ],
      code: {
        lang: "python",
        caption: "رسم مضلع بـ int32 وكتابة نص ناعم بـ LINE_AA (خلايا 36 و 38)",
        snippet: `draw = img.copy()

points = np.array([
    [[300, 180]], [[380, 120]], [[500, 190]],
    [[450, 270]], [[330, 250]]
], dtype=np.int32)

cv2.polylines(draw, [points], isClosed=True,
              color=(255, 255, 0), thickness=4)

cv2.putText(draw, "Cyan annotation", (40, 370),
            cv2.FONT_HERSHEY_SIMPLEX, fontScale=1.0,
            color=(255, 255, 0), thickness=2, lineType=cv2.LINE_AA)`
      },
      examTrap:
        "تريكتان مهمتان: (1) `cv2.polylines()` لا تقبل `float32` ولا `uint8`؛ لازم `dtype=np.int32`! (2) `cv2.LINE_8` هي الافتراضية لكنها تسبب حواف متدرجة (`Jaggies`)، بينما `cv2.LINE_AA` تعطي نصا وخطوطا ناعمة."
    },
    {
      slideNum: "عملي 11",
      title: "فضاءات الألوان وألوان BGR وفخ الـ Cyan (`Cells 39-43`)",
      tag: "مفهوم أساسي",
      callback:
        "توسعة لجدول `cv2.cvtColor()` اللي بدأناه في سكشن 1 (`Section 1`)؛ هنا بنحسم خلطا شائعا بين مفهوم اللون (`Color`) ومفهوم فضاء الألوان (`Color Space`).",
      summary:
        "فضاء الألوان (`Color Space`) هو نظام عددي لتمثيل كل الألوان مثل `BGR` و `RGB` و `Grayscale` و `HSV`؛ أما `Cyan = (255, 255, 0)` فهو **لون** داخل `BGR` وليس فضاء ألوان!",
      explanation: [
        "نبدأ الجزء الثالث: فضاءات الألوان (`Color Spaces`). فضاء الألوان هو نظام إحداثيات رياضي بيوصف أي لون بأرقام، زي `BGR` و `RGB` و `Grayscale` و `HSV`. النوتبوك بيأكد هنا على حتة بيقع فيها طلبة كتير في الامتحان: **السيان (`Cyan`) لون مش فضاء ألوان!**",
        "في نظام (`OpenCV BGR`)، كل لون ثانوي بيتكون من خلط قناتين على 255: أزرق + أخضر = `Cyan (255, 255, 0)`، أخضر + أحمر = `Yellow (0, 255, 255)`، وأزرق + أحمر = `Magenta (255, 0, 255)`."
      ],
      table: {
        headers: ["اسم اللون", "القيمة في (`OpenCV BGR`)", "القنوات الفعالة"],
        rows: [
          ["أسود (`Black`)", "`(0, 0, 0)`", "لا شيء"],
          ["أبيض (`White`)", "`(255, 255, 255)`", "الكل (`B + G + R`)"],
          ["أزرق (`Blue`)", "`(255, 0, 0)`", "`B` فقط"],
          ["أخضر (`Green`)", "`(0, 255, 0)`", "`G` فقط"],
          ["أحمر (`Red`)", "`(0, 0, 255)`", "`R` فقط"],
          ["أصفر (`Yellow`)", "`(0, 255, 255)`", "`G + R`"],
          ["سيان (`Cyan`)", "`(255, 255, 0)`", "`B + G`"],
          ["أرجواني (`Magenta`)", "`(255, 0, 255)`", "`B + R`"]
        ]
      },
      code: {
        lang: "python",
        caption: "إنشاء صورة بلون Cyan في BGR (خلية 41)",
        snippet: `CYAN = (255, 255, 0)  # B=255, G=255, R=0 (a color, NOT a color space)
cyan_img = np.zeros((200, 400, 3), dtype=np.uint8)
cyan_img[:] = CYAN
show_bgr(cyan_img, "Cyan in OpenCV BGR")`
      },
      examTrap:
        "سؤال مباشر متكرر: أي من الآتي ليس فضاء ألوان (`Color Space`)؟ (أ) `RGB` (ب) `BGR` (ج) `HSV` (د) `Cyan`. الإجابة طبعا **`Cyan`** — لأنه قيمة لون `(255, 255, 0)` داخل `BGR`!"
    },
    {
      slideNum: "عملي 12",
      title: "فضاء ألوان HSV بالتفصيل ونطاقات OpenCV (`Cells 44-46`)",
      tag: "مفهوم أساسي",
      summary:
        "فضاء (`HSV`) يفصل نوع اللون (`Hue: 0-179` في `OpenCV`) عن نقائه (`Saturation: 0-255`) وسطوعه (`Value: 0-255`)، مما يجعله أقوى بكثير من `BGR` في تمييز الألوان تحت تغير الإضاءة.",
      explanation: [
        "ليه أصلا نخترع فضاء (`HSV`) لما عندنا `BGR`؟ تخيل عندك كرة خضرا في أوضة منورة وبعدين طفيت نص النور: في `BGR` التلات قنوات `(B, G, R)` قيمهم كلها هتتغير جامد فهيبقى صعب تكتب شرط يمسك الأخضر الفاتح والغامق سوا. أما في (`HSV`) فالإضاءة اتفصلت لوحدها في قناة `V` (`Value`)، واللون نفسه فضل ثابت في قناة `H` (`Hue`)!",
        "وعشان تبقى صاحي لأكبر تريكة في (`OpenCV`): في الكتب وبرامج التصميم عجلة الألوان (`Hue`) مداها `0..360` درجة. لكن عشان `360` مبتكفيش في بايت واحد `uint8` (`0..255`)، قامت (`OpenCV`) قاسمة الزاوية على 2 فبقى مدى `H` في `OpenCV` هو **`0..179`** فقط! عشان كده في خلية 46 لما طبعنا قيم الثلاث أشكال في صورتنا لقينا: الأحمر `H=0`، الأخضر `H=60`، والأزرق `H=120`."
      ],
      table: {
        headers: ["المكون في (`HSV`)", "المعنى", "المدى في (`OpenCV 8-bit`)", "ملاحظة مهمة"],
        rows: [
          ["`H` (`Hue`)", "نوع اللون (أحمر، أخضر، أزرق...)", "`0 - 179`", "نصف الزاوية `0-360` عشان يكفي في `uint8`"],
          ["`S` (`Saturation`)", "قوة/نقاء اللون (تشبع)", "`0 - 255`", "`0` = رمادي باهت، `255` = لون صافي قوي"],
          ["`V` (`Value`)", "سطوع الإضاءة (`Brightness`)", "`0 - 255`", "`0` = أسود تماما، `255` = أقصى سطوع"]
        ]
      },
      code: {
        lang: "python",
        caption: "تحويل الصورة إلى HSV وفحص قيم H, S, V للألوان الأساسية (خلايا 45 و 46)",
        snippet: `hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
H, S, V = cv2.split(hsv)
print("H min/max:", H.min(), H.max())  # within 0..179

# Sample points: Blue, Green, Red shapes in teaching image
for x, y in [(150, 150), (430, 160), (350, 310)]:
    print(f"({x},{y}) -> BGR={img[y,x]} | HSV={hsv[y,x]}")
# Blue: H=120 | Green: H=60 | Red: H=0`
      },
      examTrap:
        "حطها حلقة في ودنك (Q5): مدى `Hue` في (`OpenCV 8-bit HSV`) هو **`0..179`** وليس `0..360` ولا `0..255`! بينما `S` و `V` مداهم `0..255`."
    },
    {
      slideNum: "عملي 13",
      title: "عزل الألوان بالماسك (`cv2.inRange`) والعمليات المنطقية (`Bitwise Ops`) (`Cells 47-54`)",
      tag: "تطبيق",
      callback:
        "الماسك الثنائي (`Binary Mask`) اللي بنطلعه هنا بـ `cv2.inRange()` هو بالظبط المدخل اللي هننظفه بعد كده بالعمليات المورفولوجية (`Opening / Closing`) في سكشن 3 (`Section 3`).",
      summary:
        "`cv2.inRange(hsv, lower, upper)` تنشئ ماسك ثنائي (`255` داخل المدى و `0` خارجه)، ثم نستخدم `cv2.bitwise_and(img, img, mask=mask)` لعزل الجسم الملون فقط.",
      explanation: [
        "دلوقتي نقدر نمسك الدايرة الخضرا في صورتنا في سطرين كود! نحدد مدى ألوان أخضر في `HSV`: مثلا `lower_green = [35, 80, 50]` و `upper_green = [85, 255, 255]` (حوالين `H=60`). دالة `cv2.inRange()` بتلف على كل بكسل: لو وقع جوه المدى تحطه `255` (أبيض)، ولو بره تحطه `0` (أسود). الناتج ده اسمه ماسك ثنائي (`Binary Mask`) (سؤال Q6).",
        "بعد ما بقى معانا الماسك، إزاي نقطع الدايرة الخضرا بألوانها الأصلية من الصورة ونطفي الباقي؟ بـ `cv2.bitwise_and(img, img, mask=green_mask)`: أي بكسل الماسك بتاعه `255` بيفضل زي ما هو، وأي بكسل الماسك بتاعه `0` بيتحول أسود! وكمان عندنا `bitwise_not` لعكس الماسك، و `bitwise_or` لدمج منطقتين، و `bitwise_xor` للفرق الحصري."
      ],
      code: {
        lang: "python",
        caption: "إنشاء ماسك أخضر وعزل الجسم وعكس الماسك (خلايا 48-52)",
        snippet: `lower_green = np.array([35, 80, 50], dtype=np.uint8)
upper_green = np.array([85, 255, 255], dtype=np.uint8)

green_mask = cv2.inRange(hsv, lower_green, upper_green)
green_only = cv2.bitwise_and(img, img, mask=green_mask)
mask_inv   = cv2.bitwise_not(green_mask)   # invert 0 <-> 255`
      },
      examTrap:
        "ملاحظة دقيقة على النوتبوك: في خلية 54 الكود بينفذ `cv2.bitwise_xor(img, green_only)` بس عنوان الرسمة اتكتب بالغلط `OR Green Mask` بدل `XOR Green Mask` (غلطة Copy-Paste من خلية 53). وتذكر إن `bitwise_and(img, img, mask=mask)` بتبقي البكسلات اللي الماسك فيها `255` فقط."
    },
    {
      slideNum: "عملي 14",
      title: "التحويل ضد توسيع البيانات (`Transformation vs. Augmentation`) والقص العشوائي (`Cells 55-63`)",
      tag: "مقارنة",
      callback:
        "الفكرة دي هتبني عليها في سكشن 9 و 10 (`Section 9 & 10`) لما ندرب شبكات (`CNN / VGG16 / ResNet`) ونستخدم توسيع البيانات عشان نمنع الـ (`Overfitting`).",
      summary:
        "نفس العملية (مثل القص أو التدوير) تكون (`Transformation`) لما يفرضها التطبيق/الموديل، وتصبح (`Augmentation`) لما نطبقها عمدا لتوليد عينات تدريب إضافية متنوعة.",
      explanation: [
        "نبدأ الجزء الخامس: توسيع البيانات (`Data Augmentation`). السؤال الفلسفي الجميل هنا: إيه الفرق بين (`Transformation`) و (`Augmentation`)؟ الفرق هو **الهدف**! لما تعمل `Resize` لكل الصور لـ `640 x 640` عشان الموديل بيستقبل المقاس ده بس، ده (`Transformation`). لكن لما تاخد نفس صورة التدريب وتعمل منها نسخ جديدة مقصوصة عشوائيا أو ملفوفة بزوايا صغيرة `[-15, -5, +5, +15]` أو مزاحة شوية عشان تزود تنوع الداتا وتخلي الموديل يعمّم أحسن، ده اسمه (`Augmentation`).",
        "بص على دالة `random_crop` في خلية 63: بنختار نسبة عشوائية `ratio` بين `0.7` و `0.95` وبنضرب فيها الارتفاع والعرض مع بعض عشان نحافظ على نسبة الأبعاد (`Aspect Ratio`)، وبعدين بنختار نقطة بداية `(x, y)` عشوائية جوه الحدود المسموحة `(0, w - cw + 1)` عشان ما نطلعش بره الصورة."
      ],
      code: {
        lang: "python",
        caption: "دالة القص العشوائي مع الحفاظ على نسبة الأبعاد (خلية 63)",
        snippet: `def random_crop(image, min_ratio=0.7, max_ratio=0.95):
    h, w = image.shape[:2]
    ratio = np.random.uniform(min_ratio, max_ratio)
    crop_h, crop_w = int(h * ratio), int(w * ratio)

    y = np.random.randint(0, h - crop_h + 1)
    x = np.random.randint(0, w - crop_w + 1)
    return image[y:y + crop_h, x:x + crop_w]

crop_aug = random_crop(img)`
      },
      workNote:
        "ليه بنكتب `h - crop_h + 1` في `np.random.randint`؟ لأن الحد الأعلى في `randint(low, high)` غير شامل (`Exclusive`)، فإضافة `+ 1` بتضمن إن القص يقدر يوصل لحد آخر صف وعمود في الصورة."
    },
    {
      slideNum: "عملي 15",
      title: "تعديل السطوع والتباين (`convertScaleAbs`) وإزاحة اللون (`Hue Shift`) (`Cells 64-68`)",
      tag: "كود",
      callback:
        "ده التطبيق العملي المباشر لتحويلات النقط الخطية (`Point Processing`) اللي درسناها في محاضرة 3 (`Chapter 3-1`)، وكمان تطبيق عملي لتفادي فخ الـ `uint8` من سكشن 1 (`Section 1`)!",
      summary:
        "`cv2.convertScaleAbs(img, alpha, beta)` تعدل التباين (`alpha`) والسطوع (`beta`) بأمان بدون `Overflow`، أما إزاحة اللون (`Hue Shift`) فتتطلب التحويل إلى `int16` ثم `% 180`.",
      explanation: [
        "عشان الموديل يتعود على صور متصورة بالليل أو في الشمس، بنعمل (`Brightness & Contrast Augmentation`) بالمعادلة الخطية `new = saturate(|alpha * img + beta|)` باستخدام `cv2.convertScaleAbs()`. هنا `alpha` هو معامل التباين (`Contrast`: فوق `1.0` يزود التباين وتحت `1.0` يقلله)، و `beta` هو إزاحة السطوع (`Brightness`: موجب يفتح وسالب يغمق). ميزة الدالة دي إنها بتعمل (`Clipping`) أوتوماتيك في `[0, 255]` وترجع `uint8` بدون أي `Wrap-around`!",
        "أما لتغيير الألوان بشكل منضبط (`Hue Shift`) في خلية 68، بنحول الصورة لـ `HSV`، وبعدين **إجباري** نحولها لـ `np.int16` قبل ما نضيف أو نطرح `shift`! ليه؟ عشان لو `H` كان `170` وجمعنا `+20` يطلع `190` وبعدين `190 % 180 = 10` (يرجع للأحمر بسلاسة على عجلة الألوان الدائرية)، وكمان لو طرحنا من `H = 5` يطلع سالب ويتلف صح بـ `% 180` من غير ما يضرب في `uint8`."
      ],
      formula: "convertScaleAbs: dst = saturate_uint8(|alpha * src + beta|)  |  Hue shift: H_new = (int16(H) + shift) % 180",
      code: {
        lang: "python",
        caption: "السطوع والتباين بـ convertScaleAbs وإزاحة اللون بـ int16 (خلايا 66 و 68)",
        snippet: `brighter      = cv2.convertScaleAbs(img, alpha=1.0, beta=40)
high_contrast = cv2.convertScaleAbs(img, alpha=1.4, beta=0)

def hue_shift(image, shift):
    hsv_img = cv2.cvtColor(image, cv2.COLOR_BGR2HSV).astype(np.int16)
    hsv_img[:, :, 0] = (hsv_img[:, :, 0] + shift) % 180
    hsv_img = np.clip(hsv_img, 0, 255).astype(np.uint8)
    return cv2.cvtColor(hsv_img, cv2.COLOR_HSV2BGR)`
      },
      examTrap:
        "فخان مهمان جدا: (1) في `convertScaleAbs`، `alpha` للتباين (`Contrast`) و `beta` للسطوع (`Brightness`) — متعكسهمش! (2) في `hue_shift` لازم تحول لـ `int16` قبل الجمع وتاخد **`% 180`** (وليس `% 256` ولا `% 360`) عشان مدى `Hue` في `OpenCV` هو `0..179`."
    },
    {
      slideNum: "عملي 16",
      title: "الحفاظ على الليبلز (`Label Preservation`) وتحديث الـ Bounding Box (`Cells 69-73`)",
      tag: "تطبيق",
      summary:
        "في (`Object Detection`) وأي مهمة مكانية، لو عملت تحويل هندسي للصورة لازم تحدث الـ (`Bounding Box`) بنفس التحويل؛ وفي القلب الأفقي يصبح الصندوق `(W - x2, y1, W - x1, y2)`.",
      explanation: [
        "وصلنا لأهم قاعدة عملية في الجزء السادس (أسئلة Q7 و Q10): في التصنيف العادي (`Classification`) الصورة كلها ليها ليبل واحد (مثلا 'قطة')، فلو قلبتها أفقيا بتفضل 'قطة'. لكن في اكتشاف الأجسام (`Object Detection`) أو التقسيم (`Segmentation`) أو النقاط المفتاحية (`Keypoints`)، الليبل مربوط بمكان البكسلات!",
        "تخيل عندك صورة عرضها `W = 600` وفيها جسم على الشمال جوه صندوق `(x1=50, y1=80, x2=220, y2=260)`. لما تعمل `cv2.flip(img, 1)`، الجسم اتنقل للناحية اليمين! لو سبت الصندوق القديم `(50, 80, 220, 260)` هيبقى بيشاور على الهوا! عشان نحدثه صح: الارتفاع `y1, y2` مش بيتغير في القلب الأفقي، أما `x1` الجديدة فبتساوي `W - x2` (الحافة اليمين القديمة بقت الشمال الجديدة!) و `x2` الجديدة بتساوي `W - x1`."
      ],
      formula: "Horizontal Flip BBox (width W): (x1, y1, x2, y2) -> (W - x2, y1, W - x1, y2)",
      code: {
        lang: "python",
        caption: "تحديث إحداثيات الـ Bounding Box بعد القلب الأفقي (خلية 71)",
        snippet: `def flip_bbox_horizontal(box, image_width):
    x1, y1, x2, y2 = box
    return (image_width - x2, y1, image_width - x1, y2)

W = img.shape[1]                       # 600
box = (50, 80, 220, 260)
new_box = flip_bbox_horizontal(box, W) # (380, 80, 550, 260)

flipped = cv2.flip(img, 1)
cv2.rectangle(flipped, (new_box[0], new_box[1]),
              (new_box[2], new_box[3]), (255, 255, 0), 3)`
      },
      example:
        "بالتعويض بالأرقام من خلية 71: العرض `W = 600` والصندوق الأصلي `(50, 80, 220, 260)`. إذن `new_x1 = 600 - 220 = 380` و `new_x2 = 600 - 50 = 550`، بينما `y1 = 80` و `y2 = 260` ثابتين -> الصندوق الجديد `(380, 80, 550, 260)`. لاحظ إن العرض ثابت: `550 - 380 = 170` زي `220 - 50 = 170`!",
      examTrap:
        "غلط شائع في المسائل: الناس بتكتب `(W - x1, y1, W - x2, y2)` وده غلط لأن `W - x1` أكبر من `W - x2` فبيقلب `x1` و `x2`! الصحيح دايما `new_x1 = W - x2` (الأصغر) و `new_x2 = W - x1` (الأكبر)."
    }
  ],
  flashcards: [
    {
      front: "ما ترتيب الأبعاد في المعامل `dsize` داخل `cv2.resize()` و `cv2.warpAffine()`؟",
      back: "`(width, height)` — أي العرض أولا ثم الارتفاع، عكس `img.shape` التي تكون `(height, width)`.",
      type: "تعريف",
      secondOrder: false,
      contextDependent: true
    },
    {
      front: "أي طريقة (`Interpolation`) في `cv2.resize()` هي الأفضل لكل من: التصغير (`Shrinking`)، التكبير الناعم، وماسكات التقسيم (`Segmentation Masks`)؟",
      back: "التصغير: `INTER_AREA` | التكبير الناعم: `INTER_CUBIC` (أو `INTER_LINEAR` للأسرع) | الماسكات: `INTER_NEAREST` للحفاظ على أرقام الكلاسات.",
      type: "مقارنة",
      secondOrder: false,
      contextDependent: false
    },
    {
      front: "ما الفرق بين القيم `1` و `0` و `-1` في `cv2.flip(img, flipCode)`؟",
      back: "`1` = قلب أفقي (`Horizontal`)، `0` = قلب رأسي (`Vertical`)، `-1` = الاثنين معا (أفقي + رأسي).",
      type: "تعريف",
      secondOrder: false,
      contextDependent: false
    },
    {
      front: "اذكر 3 مهام يكون فيها تطبيق الـ (`Horizontal Flip`) كـ (`Augmentation`) قرارا خاطئا ويضر الموديل، ولماذا؟",
      back: "1) إشارات المرور (`Turn Left` تصبح `Turn Right`)، 2) النصوص والأرقام (`OCR`: `b <-> d`)، 3) الصور الطبية ذات الاتجاه التشريحي غير المتماثل — لأنه يغير المعنى الدلالي للصورة.",
      type: "تفكير عميق — Second-Order",
      secondOrder: true,
      contextDependent: true
    },
    {
      front: "ما الفرق الدقيق بين `cv2.BORDER_REFLECT` و `cv2.BORDER_REFLECT_101` على صف أصلي `abcd`؟",
      back: "`BORDER_REFLECT` يكرر بكسل الحافة: `dcba|abcd|dcba`. أما `BORDER_REFLECT_101` (الافتراضي في `OpenCV`) لا يكرر بكسل الحافة: `dcb|abcd|cba`.",
      type: "مقارنة",
      secondOrder: false,
      contextDependent: false
    },
    {
      front: "لماذا نفضل `cv2.rotate()` على `cv2.warpAffine()` عند الدوران بمضاعفات 90 درجة؟",
      back: "لأن `cv2.rotate()` أسرع ولا تحتاج مصفوفة، وتعيد ترتيب البكسلات بدون أي فقدان جودة (`No Interpolation Loss`) وبدون فراغات حواف.",
      type: "مقارنة",
      secondOrder: false,
      contextDependent: false
    },
    {
      front: "كيف نكتب مصفوفة الإزاحة (`Translation Matrix`) لتحريك صورة 80 بكسل لليمين و 40 بكسل لأسفل؟ وما نوع بياناتها الإجباري؟",
      back: "`M = np.float32([[1, 0, 80], [0, 1, 40]])` — يجب أن تكون `np.float32` (أو `float64`) وبأقواس مصفوفة `[ ]`.",
      type: "تطبيق",
      secondOrder: false,
      contextDependent: false
    },
    {
      front: "لماذا يجب استدعاء `img.copy()` قبل استخدام دوال الرسم مثل `cv2.rectangle()` أو `cv2.putText()`؟",
      back: "لأن دوال الرسم في (`OpenCV`) تعدل المصفوفة في مكانها (`In-place`) فتغير الصورة الأصلية مباشرة.",
      type: "تطبيق",
      secondOrder: false,
      contextDependent: false
    },
    {
      front: "هل رسم المربعات والنصوص (`cv2.rectangle`, `cv2.putText`) يُعد نوعا من الـ (`Data Augmentation`)؟",
      back: "لا! الرسم هو (`Annotation / Visualization`) فقط ولا يولّد تنوعا واقعيا لعينات التدريب.",
      type: "تعريف",
      secondOrder: false,
      contextDependent: false
    },
    {
      front: "ما الشرطان اللذان غالبا ما يسببان أخطاء عند استدعاء `cv2.polylines()`؟",
      back: "يجب أن تكون مصفوفة النقاط من نوع `dtype=np.int32`، وأن تُمرر داخل قائمة `[points]`.",
      type: "تطبيق",
      secondOrder: false,
      contextDependent: false
    },
    {
      front: "هل (`Cyan`) فضاء ألوان (`Color Space`) أم لون (`Color`)؟ وما قيمته في `OpenCV BGR`؟",
      back: "`Cyan` هو **لون** وليس فضاء ألوان! وقيمته في `BGR` هي `(255, 255, 0)` (أزرق + أخضر).",
      type: "تعريف",
      secondOrder: false,
      contextDependent: false
    },
    {
      front: "ما هي نطاقات `H` و `S` و `V` في صورة 8-bit (`HSV`) داخل (`OpenCV`)؟ ولماذا نطاق `H` مختلف عن `0..360`؟",
      back: "`H`: `0..179`، `S`: `0..255`، `V`: `0..255`. قُسمت زاوية `Hue` على 2 حتى تكفي داخل بايت واحد (`uint8`: `0..255`).",
      type: "تفكير عميق — Second-Order",
      secondOrder: true,
      contextDependent: false
    },
    {
      front: "لماذا نفضل فضاء (`HSV`) على (`BGR`) عند عزل جسم ملون باستخدام `cv2.inRange()`؟",
      back: "لأن `HSV` يفصل نوع اللون (`Hue`) عن شدة الإضاءة (`Value`) والتشبع (`Saturation`)، فيصبح العزل أكثر ثباتا مع تغير الإضاءة والظلال.",
      type: "تفكير عميق — Second-Order",
      secondOrder: true,
      contextDependent: false
    },
    {
      front: "في `cv2.convertScaleAbs(img, alpha, beta)`، ما دور كل من `alpha` و `beta`؟",
      back: "`alpha` يتحكم في التباين (`Contrast` بالضرب)، و `beta` يتحكم في السطوع (`Brightness` بالجمع)، مع قص تلقائي للقيم داخل `[0, 255]`.",
      type: "تعريف",
      secondOrder: false,
      contextDependent: false
    },
    {
      front: "عند عمل (`Hue Shift`) في `OpenCV`، لماذا نحول لـ `np.int16` ثم نطبق `% 180` بدل الجمع المباشر على `uint8`؟",
      back: "لتجنب التفاف `uint8` حول `256` (الذي يعطي قيما خاطئة خارج `0..179` أو عند الطرح السالب)، ولإبقاء دوران عجلة الألوان صحيحا داخل `0..179`.",
      type: "تفكير عميق — Second-Order",
      secondOrder: true,
      contextDependent: false
    },
    {
      front: "متى تُعد عملية `Crop` أو `Resize` تحويلا (`Transformation`) ومتى تُعد توسيع بيانات (`Augmentation`)؟",
      back: "تكون (`Transformation`) عندما نطبقها لتلبية متطلب للتطبيق أو مقاس الموديل، وتكون (`Augmentation`) عندما نطبقها عمدا لتوليد نسخ تدريب إضافية.",
      type: "مقارنة",
      secondOrder: false,
      contextDependent: true
    },
    {
      front: "صورة عرضها `W = 600` وبها (`Bounding Box`) إحداثياته `(50, 80, 220, 260)`. ما الإحداثيات الجديدة بعد `cv2.flip(img, 1)`؟",
      back: "`(W - x2, y1, W - x1, y2) = (600 - 220, 80, 600 - 50, 260) = (380, 80, 550, 260)`.",
      type: "تفكير عميق — Second-Order",
      secondOrder: true,
      contextDependent: false
    }
  ],
  quiz: [
    {
      q: "إذا طبقت `out = cv2.resize(img, (300, 200), interpolation=cv2.INTER_AREA)` على صورة ملونة، فما هو `out.shape`؟",
      type: "mcq",
      options: [
        "`(300, 200, 3)`",
        "`(200, 300, 3)`",
        "`(200, 300)`",
        "`(300, 200)`"
      ],
      correct: 1,
      explanation:
        "في `cv2.resize()` يُمرر `dsize` بترتيب `(width, height) = (300, 200)`، لكن `out.shape` في (`NumPy`) يكون `(height, width, channels) = (200, 300, 3)`."
    },
    {
      q: "ما ناتج تطبيق `cv2.BORDER_REFLECT_101` (الافتراضي في `OpenCV`) على صف بكسلات حدوده `abcd`؟",
      type: "mcq",
      options: [
        "`aaaa|abcd|dddd`",
        "`dcba|abcd|dcba`",
        "`dcb|abcd|cba`",
        "`iiii|abcd|iiii`"
      ],
      correct: 2,
      explanation:
        "`BORDER_REFLECT_101` يعكس الصورة بدون تكرار بكسل الحافة نفسه (`dcb|abcd|cba`)، أما `BORDER_REFLECT` فهو الذي يكرر بكسل الحافة (`dcba|abcd|dcba`)."
    },
    {
      q: "أي كود في `cv2.flip(img, flipCode)` ينفذ قلبا أفقيا (`Horizontal Flip`: يمين <-> شمال)؟",
      type: "mcq",
      options: ["`0`", "`1`", "`-1`", "`2` فقط ولا يقبل `1`"],
      correct: 1,
      explanation:
        "`1` (أو أي موجب) ينفذ قلبا أفقيا، `0` ينفذ قلبا رأسيا، و `-1` (أو أي سالب) ينفذ القلب في الاتجاهين معا."
    },
    {
      q: "في أي من المهام التالية يُعد تطبيق (`Horizontal Flip`) كـ (`Data Augmentation`) خطأً يفسد بيانات التدريب؟",
      type: "mcq",
      options: [
        "تصنيف صور القطط والكلاب",
        "تصنيف صور السيارات من الجانب لتحديد وجود سيارة فقط",
        "قراءة إشارات المرور (انعطف يمينا / انعطف يسارا) والنصوص (`OCR`)",
        "تمييز صور الزهور والورود"
      ],
      correct: 2,
      explanation:
        "قلب إشارات المرور أو الحروف والأرقام أفقيا يغير معناها الحقيقي مع بقاء الليبل القديم، فيعلم الموديل معلومات خاطئة."
    },
    {
      q: "ما نوع البيانات (`dtype`) المطلوب لمصفوفة الإزاحة `M_trans` في `cv2.warpAffine()`، ولأي اتجاه تحرك `tx = 50, ty = 30` الصورة؟",
      type: "mcq",
      options: [
        "`uint8`، وتحركها 50 لليسار و 30 لأعلى",
        "`np.float32`، وتحركها 50 لليمين و 30 لأسفل",
        "`np.int32`، وتحركها 50 لليمين و 30 لأعلى",
        "`np.float32`، وتحركها 50 لأسفل و 30 لليمين"
      ],
      correct: 1,
      explanation:
        "`warpAffine` تتطلب مصفوفة `2x3` من نوع عشري (`np.float32` أو `float64`)، و `+tx` يحرك لليمين و `+ty` يحرك لأسفل لأن محور `y` يزداد نحو الأسفل."
    },
    {
      q: "رسم مستطيلات ونصوص على الصور باستخدام `cv2.rectangle()` و `cv2.putText()` يُصنف كـ (`Image Augmentation`) لتحسين تدريب الموديل.",
      type: "tf",
      options: ["صح (`True`)", "خطأ (`False`)"],
      correct: 1,
      explanation:
        "خطأ! دوال الرسم تُستخدم للـ (`Annotation / Visualization`) فقط ولا تُعد توسيع بيانات (`Augmentation`)."
    },
    {
      q: "عند استدعاء `cv2.polylines(draw, [pts], True, (255, 255, 0), 3)`، ما هو الـ `dtype` الإجباري لمصفوفة النقاط `pts`؟",
      type: "mcq",
      options: ["`np.uint8`", "`np.float32`", "`np.int32`", "`np.bool_`"],
      correct: 2,
      explanation:
        "`cv2.polylines()` تشترط أن تكون إحداثيات الرؤوس مصفوفة صحيحة من نوع `np.int32`."
    },
    {
      q: "أي العبارات التالية صحيحة بخصوص `Cyan` وفضاء `HSV` في (`OpenCV`)؟",
      type: "mcq",
      options: [
        "`Cyan` فضاء ألوان ومدى `Hue` في `OpenCV` هو `0..360`",
        "`Cyan` هو قيمة لون `(255, 255, 0)` في `BGR` وليس فضاء ألوان، ومدى `Hue` في `OpenCV` هو `0..179`",
        "`Cyan` قيمته `(0, 255, 255)` في `BGR` ومدى `Hue` هو `0..255`",
        "`HSV` لا يحتوي على قناة إضاءة"
      ],
      correct: 1,
      explanation:
        "في `OpenCV BGR`: `Cyan = (255, 255, 0)` وهو لون وليس فضاء ألوان، ومدى قناة `Hue` لصور 8-bit هو `0..179`."
    },
    {
      q: "ما ناتج تطبيق `cv2.convertScaleAbs(img, alpha=1.4, beta=-30)` على صورة؟",
      type: "mcq",
      options: [
        "زيادة التباين (`Contrast`) وتغميق السطوع (`Darker`)",
        "تقليل التباين وتفتيح السطوع",
        "تغيير حجم الصورة بنسبة 1.4 وتدويرها -30 درجة",
        "إزاحة قناة `Hue` بمقدار -30"
      ],
      correct: 0,
      explanation:
        "`alpha = 1.4 > 1.0` يزيد التباين، و `beta = -30 < 0` يقلل السطوع (يغمق الصورة)، مع قص تلقائي للقيم في `[0, 255]`."
    },
    {
      q: "عند تنفيذ (`Hue Shift`) على صورة `HSV` في (`OpenCV`)، أي سطر كود هو الصحيح لتجنب أخطاء الـ `uint8`؟",
      type: "mcq",
      options: [
        "`hsv[:, :, 0] = (hsv[:, :, 0] + shift) % 360`",
        "`hsv_i16 = hsv.astype(np.int16); hsv_i16[:, :, 0] = (hsv_i16[:, :, 0] + shift) % 180`",
        "`hsv[:, :, 0] = hsv[:, :, 0] + shift` مباشرة على `uint8`",
        "`hsv[:, :, 1] = (hsv[:, :, 1] + shift) % 180`"
      ],
      correct: 1,
      explanation:
        "يجب التحويل أولا إلى `np.int16` ثم جمع `shift` وأخذ باقي القسمة `% 180` لأن مدى قناة `H` (القناة 0) هو `0..179`، ثم التحويل تاني لـ `uint8`."
    },
    {
      q: "ما القيم التي تحتويها مصفوفة الـ (`Binary Mask`) الناتجة من `cv2.inRange(hsv, lower, upper)`؟",
      type: "mcq",
      options: [
        "`0` و `1` فقط",
        "`0` و `255` (حيث `255` للبكسلات داخل المدى و `0` لخارج المدى)",
        "قيم `BGR` الأصلية داخل المدى و `0` خارجه",
        "قيم `float32` بين `0.0` و `1.0`"
      ],
      correct: 1,
      explanation:
        "`cv2.inRange()` تنتج ماسك `uint8` بقيمتين فقط: `255` للبكسل الواقع داخل `[lower, upper]` و `0` للبكسل خارجه؛ ثم نمرره لـ `cv2.bitwise_and(img, img, mask=mask)` لعزل الألوان."
    },
    {
      q: "صورة عرضها `W = 800` وارتفاعها `H = 500` بها (`Bounding Box`) إحداثياته `(x1=100, y1=120, x2=300, y2=400)`. ما الإحداثيات الصحيحة للصندوق بعد تنفيذ قلب أفقي `cv2.flip(img, 1)`؟",
      type: "mcq",
      options: [
        "`(700, 120, 500, 400)`",
        "`(500, 120, 700, 400)`",
        "`(100, 100, 300, 380)`",
        "`(500, 100, 700, 380)`"
      ],
      correct: 1,
      explanation:
        "في القلب الأفقي تظل `y1=120, y2=400` ثابتة، ويصبح `new_x1 = W - x2 = 800 - 300 = 500` و `new_x2 = W - x1 = 800 - 100 = 700` -> `(500, 120, 700, 400)`."
    }
  ]
});
