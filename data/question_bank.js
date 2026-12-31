window.COURSE_DATA.questionBank = [
  // =========================================================================
  // Section 1: OpenCV & Image Fundamentals (20 questions)
  // =========================================================================
  {
    category: "سكشن 1: أساسيات OpenCV والصور",
    q: "An image has the shape `(480, 640, 3)`. What does the number `3` represent?",
    options: [
      "Image resolution",
      "Number of pixels",
      "Number of color channels",
      "Number of dimensions"
    ],
    correct: 2,
    explanation: "بص يا بطل: الـ `shape` في `NumPy` و `OpenCV` دايما بيتكتب بالترتيب `(Height, Width, Channels)`. هنا `480` هو الارتفاع (الصفوف)، `640` هو العرض (الأعمدة)، والـ `3` هي عدد قنوات الألوان (`Number of color channels`: `B`, `G`, `R`). خلي بالك من الفخ بتاع اختيار `Number of dimensions`؛ صح إن عدد الأبعاد (`img.ndim`) هنا يساوي 3 برضو، لكن الرقم `3` جوه الـ `shape` نفسه معناه عدد قنوات الألوان (ولو الصورة كانت `RGBA` كان هيبقى `4` رغم إن `ndim` لسه `3`)."
  },
  {
    category: "سكشن 1: أساسيات OpenCV والصور",
    q: "You load a color image using `cv2.imread()`. Which color order does OpenCV use by default?",
    options: [
      "RGB",
      "BGR",
      "HSV",
      "Grayscale"
    ],
    correct: 1,
    explanation: "أشهر قاعدة في `OpenCV` ولازم تبقى محفورة في دماغك: دالة `cv2.imread()` بتقرأ الصور الملونة افتراضيا بترتيب `BGR` (`Blue`, `Green`, `Red`) مش `RGB`! باقي المكتبات زي `Matplotlib` و `PIL` بتستخدم `RGB`، أما `HSV` و `Grayscale` فمحتاج تحوّل ليهم صراحة أو تمرر flag زي `cv2.IMREAD_GRAYSCALE`."
  },
  {
    category: "سكشن 1: أساسيات OpenCV والصور",
    q: "Consider the following code: `img = cv2.imread(\"image.jpg\"); print(img.shape)`. The output is `(720, 1280, 3)`. What is the image resolution?",
    options: [
      "720 x 1280",
      "1280 x 720",
      "1280 x 1280",
      "720 x 720"
    ],
    correct: 1,
    explanation: "تريكة امتحان كلاسيكية! الـ `img.shape` بيديك `(Height, Width, Channels)` يعني الارتفاع `720` والعرض `1280`. لكن لما بنتكلم عن دقة الصورة (`Image Resolution`) العرف العالمي دايما بيتكتب `Width x Height` (زي HD `1280 x 720` أو Full HD `1920 x 1080`). عشان كده الإجابة الصح `1280 x 720` مش `720 x 1280`."
  },
  {
    category: "سكشن 1: أساسيات OpenCV والصور",
    q: "Which statement correctly describes a grayscale image?",
    options: [
      "Each pixel contains three color values.",
      "Each pixel contains one intensity value.",
      "Each pixel contains four channels.",
      "Grayscale images cannot be represented as NumPy arrays."
    ],
    correct: 1,
    explanation: "الصورة الـ `Grayscale` بتكون مصفوفة ثنائية الأبعاد (`2D NumPy array`) شكلها `(Height, Width)`، وكل بكسل فيها بيحتوي على قيمة شدة إضاءة واحدة بس (`one intensity value`) عادة من `0` (أسود) لحد `255` (أبيض). 3 قيم ده `BGR/RGB`، و4 قنوات ده `BGRA/RGBA` (مع قناة الشفافية `Alpha`)."
  },
  {
    category: "سكشن 1: أساسيات OpenCV والصور",
    q: "You want to display an image loaded using OpenCV with Matplotlib while preserving its correct colors. Which operation should you perform?",
    options: [
      "`cv2.COLOR_RGB2GRAY`",
      "`cv2.COLOR_BGR2RGB`",
      "`cv2.COLOR_GRAY2BGR`",
      "`cv2.COLOR_BGR2HSV`"
    ],
    correct: 1,
    explanation: "لأن `OpenCV` بيقرأ الصورة `BGR` بينما `Matplotlib` (`plt.imshow`) بيعرضها على إنها `RGB`، لو عرضتها مباشرة الأحمر والأزرق هيتبدلوا والوشوش هتطلع زرقاء! الحل إنك تحوّلها بـ `cv2.cvtColor(img, cv2.COLOR_BGR2RGB)` قبل العرض. باقي الاختيارات بتحوّل لرمادي أو `HSV` وده بيغير طبيعة الصورة مش بيظبط ألوان العرض."
  },
  {
    category: "سكشن 1: أساسيات OpenCV والصور",
    q: "Consider this code: `img = cv2.imread(\"image.jpg\"); b, g, r = cv2.split(img)`. What does the variable `r` contain?",
    options: [
      "The complete original image.",
      "The red channel as a 2D matrix.",
      "The grayscale version of the image.",
      "The blue and red channels combined."
    ],
    correct: 1,
    explanation: "دالة `cv2.split(img)` بتفصل الصورة الملونة (`3D array` بشكل `(H, W, 3)`) لـ 3 مصفوفات ثنائية الأبعاد (`2D matrices`) كل واحدة شكلها `(H, W)`: الأولى `b` (الأزرق)، التانية `g` (الأخضر)، والتالتة `r` (الأحمر). إذن `r` عبارة عن قناة الأحمر لوحدها كمصفوفة `2D`، ومش هي الصورة الرمادية (`Grayscale` بتتحسب بمتوسط موزون للقنوات التلاتة مش قناة واحدة)."
  },
  {
    category: "سكشن 1: أساسيات OpenCV والصور",
    q: "An image has the data type `uint8`. What happens if you try to store a value greater than `255` in this data type?",
    options: [
      "It automatically changes to `float32`.",
      "It can represent unlimited positive values.",
      "It cannot represent values outside the range 0-255.",
      "It converts the image to grayscale."
    ],
    correct: 2,
    explanation: "النوع `uint8` (`Unsigned 8-bit Integer`) بيخزن كل رقم في `8 bits` بس، يعني أقصى عدد من القيم هو `2^8 = 256` قيمة، ومداه محصور بين `0` و `255`. عشان كده مستحيل يمثل أي قيمة بره النطاق ده (ولو زودت عليه في `NumPy` بيحصل `Overflow / Wrap-around` باقي القسمة على `256`، وما بيحولش النوع لـ `float32` تلقائيا)."
  },
  {
    category: "سكشن 1: أساسيات OpenCV والصور",
    q: "An image is loaded using OpenCV and has the following shape: `img.shape = (600, 800, 3)`. Which statement is correct?",
    options: [
      "The image has 600 columns, 800 rows, and 3 pixels.",
      "The image has 480,000 pixels and 1,440,000 stored channel values.",
      "The image has 1,440,000 pixels and 480,000 stored values.",
      "The image has a resolution of 600 x 800 channels."
    ],
    correct: 1,
    explanation: "احسبها معايا ببساطة: عدد البكسلات = `Height x Width = 600 x 800 = 480,000` بكسل. وبما إن كل بكسل فيه 3 قنوات ألوان (`B, G, R`)، يبقى إجمالي القيم المخزنة (`img.size`) = `480,000 x 3 = 1,440,000` قيمة. اختيار A عكس الصفوف والأعمدة (600 صف و 800 عمود مش العكس)، و C عكس البكسلات بالقيم المخزنة."
  },
  {
    category: "سكشن 1: أساسيات OpenCV والصور",
    q: "Consider the following code: `img = np.zeros((100, 200, 3), dtype=np.uint8); img[:, :, 0] = 255`. What color does this image represent when correctly displayed using OpenCV's BGR-to-RGB conversion?",
    options: [
      "Red",
      "Green",
      "Blue",
      "White"
    ],
    correct: 2,
    explanation: "ركز هنا كويس: إحنا بنمشي بترتيب `OpenCV` اللي هو `BGR` (`0=Blue`, `1=Green`, `2=Red`). لما عملنا `img[:, :, 0] = 255` وسيبنا الباقي أصفار، بقى كل بكسل قيمته `(255, 0, 0)` في الـ `BGR`، يعني أزرق صافي (`Blue`)! ولما نحوّلها صح من `BGR` لـ `RGB` هتبقى `(0, 0, 255)` فتتعرض أزرق برضو. لو كان طلب `Red` كنا هنكتب `img[:, :, 2] = 255`."
  },
  {
    category: "سكشن 1: أساسيات OpenCV والصور",
    q: "An image is loaded using: `img = cv2.imread(\"photo.png\", cv2.IMREAD_GRAYSCALE)`. Which of the following is the most accurate description of its representation?",
    options: [
      "Its shape is `(height, width, 3)` because grayscale contains three intensity channels.",
      "Its shape is `(height, width)` because each pixel has one intensity value.",
      "Its shape is `(width, height, 1)` because OpenCV reverses image dimensions.",
      "Its shape is `(height, width, 4)` because grayscale includes an alpha channel."
    ],
    correct: 1,
    explanation: "الـ flag `cv2.IMREAD_GRAYSCALE` بيقرأ الصورة كقناة واحدة بس، فـ `OpenCV` بيرجع مصفوفة `2D` شكلها `(height, width)` بدون بُعد تالت للقنوات، لأن كل بكسل له قيمة شدة إضاءة واحدة (`intensity`). خلي بالك إن `(width, height, 1)` غلط لسببين: `NumPy` بيبدا بالارتفاع مش العرض، والـ grayscale في `OpenCV` بيكون `2D` مش `3D`."
  },
  {
    category: "سكشن 1: أساسيات OpenCV والصور",
    q: "A student executes the following code: `img = cv2.imread(\"photo.png\"); plt.imshow(img)`. The displayed image has incorrect red and blue colors. What is the most appropriate correction?",
    options: [
      "`img = cv2.cvtColor(img, cv2.COLOR_RGB2BGR)`",
      "`img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)`",
      "`img = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)`",
      "`img = img.astype(np.float32)`"
    ],
    correct: 1,
    explanation: "الصورة جاية من `cv2.imread()` بترتيب `BGR`، وإحنا عايزين نعرضها بـ `plt.imshow()` اللي بيقرأ `RGB`، فالتحويل الصحيح والمناسب منطقيا هو `cv2.cvtColor(img, cv2.COLOR_BGR2RGB)`. (ملاحظة سريعة للمبرمجين: رياضيا `COLOR_RGB2BGR` برضو بتبدل القناة `0` مع `2`، لكن دلاليا وكتابة كود صح في الامتحان والشغل، الصورة أصلها `BGR` وعايزينها `RGB` فالاختيار الصح بلا نقاش هو `COLOR_BGR2RGB`)."
  },
  {
    category: "سكشن 1: أساسيات OpenCV والصور",
    q: "Consider the following code: `img = np.zeros((50, 100, 3), dtype=np.uint8); print(img.shape); print(img.ndim); print(img.size)`. What is the correct output?",
    options: [
      "`(50, 100, 3)`, `3`, `15000`",
      "`(100, 50, 3)`, `3`, `15000`",
      "`(50, 100)`, `2`, `5000`",
      "`(50, 100, 3)`, `2`, `15000`"
    ],
    correct: 0,
    explanation: "تعال نراجع التلات خصائص دول في `NumPy`: أول حاجة `img.shape` بترجع نفس الأبعاد اللي أنشأنا بيها المصفوفة `(50, 100, 3)`. تاني حاجة `img.ndim` هي عدد الأبعاد (طول الـ `shape`) يعني `3`. تالت حاجة `img.size` هو إجمالي عدد العناصر = `50 * 100 * 3 = 15000`. (وخلي بالك كمان إن `img.nbytes` في `uint8` هتساوي `15000` بايت، لكن لو حولنا لـ `float32` هتضرب في 4 وتبقى `60000` بايت)."
  },
  {
    category: "سكشن 1: أساسيات OpenCV والصور",
    q: "An image has the following properties: `img = cv2.imread('photo.png')`, `img.shape = (400, 600, 3)`. A student wants to access the red-channel value of the pixel at Cartesian image coordinates `(x=250, y=100)`. Which expression is correct?",
    options: [
      "`img[250, 100, 0]`",
      "`img[100, 250, 2]`",
      "`img[250, 100, 2]`",
      "`img[100, 250, 0]`"
    ],
    correct: 1,
    explanation: "ده من أهم أسئلة الامتحانات وبيوقع ناس كتير! عندنا قاعدتين لازم تجمعهم سوا: أولا في `NumPy` الفهرسة بتكون `img[row, col, channel]` يعني `[y, x, channel]` فـ `y=100` تيجي الأول وبعدين `x=250`. ثانيا الصورة متقريّة بـ `cv2.imread` يعني نظامها `BGR`، فقناة الأحمر (`Red`) هي القناة رقم `2` (مش `0`؛ `0` للأزرق). إذن الناتج الصحيح هو `img[100, 250, 2]`."
  },
  {
    category: "سكشن 1: أساسيات OpenCV والصور",
    q: "Consider the following code: `b, g, r = cv2.split(img); merged = cv2.merge((r, g, b))`. Assuming `img` is an OpenCV BGR image, what is the result?",
    options: [
      "The original BGR image is reconstructed exactly.",
      "The image becomes grayscale.",
      "The red and blue channels are exchanged.",
      "The image gains an additional alpha channel."
    ],
    correct: 2,
    explanation: "تريكة جميلة: إحنا فصلنا الصورة بالترتيب الصح `b, g, r = cv2.split(img)`، لكن لما رجعنا ندمجهم عملنا `cv2.merge((r, g, b))`! يعني حطينا قناة الأحمر في الأول وقناة الأزرق في الآخر، وده معناه إننا بدّلنا قناتي الأحمر والأزرق (`Red and Blue channels are exchanged`) — يعني حولناها من `BGR` لـ `RGB` مش رجّعناها `BGR` زي ما كانت."
  },
  {
    category: "سكشن 1: أساسيات OpenCV والصور",
    q: "In NumPy image indexing, `img[row, col]` means that the first index represents the horizontal position (`x`), and the second represents the vertical position (`y`).",
    options: [
      "صح (True)",
      "غلط (False)"
    ],
    correct: 1,
    explanation: "غلط طبعا! في `NumPy` أول index هو رقم الصف (`row`) وده بيمثل الموقع الرأسي (`y` من فوق لتحت)، وتاني index هو رقم العمود (`col`) وده بيمثل الموقع الأفقي (`x` من الشمال لليمين). الجملة عكستهم تماما عشان تلخبطك مع دوال الرسم في `OpenCV` اللي بتاخد `(x, y)`."
  },
  {
    category: "سكشن 1: أساسيات OpenCV والصور",
    q: "The function `cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)` converts a three-channel BGR image into a single-channel grayscale image.",
    options: [
      "صح (True)",
      "غلط (False)"
    ],
    correct: 0,
    explanation: "صح 100%! دالة `cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)` بتحول الصورة الـ `BGR` اللي شكلها `(H, W, 3)` لصورة رمادية بقناة واحدة بس شكلها `(H, W)` باستخدام معادلة شدة الإضاءة (`Luminance`) الموزونة من التلات قنوات."
  },
  {
    category: "سكشن 1: أساسيات OpenCV والصور",
    q: "Two images with the same resolution must have the same physical display or print size.",
    options: [
      "صح (True)",
      "غلط (False)"
    ],
    correct: 1,
    explanation: "غلط! صورتين ليهم نفس الـ `Resolution` (مثلا `1280 x 720` بكسل) مش شرط أبدا يطلعوا بنفس الحجم الفيزيائي بالسنتيمتر على الشاشة أو في الطباعة. الحجم الفيزيائي بيعتمد على كثافة البكسلات (`PPI` للشاشة أو `DPI` للطباعة)؛ نفس الصورة ممكن تتعرض على شاشة موبايل 6 بوصة أو تليفزيون 55 بوصة!"
  },
  {
    category: "سكشن 1: أساسيات OpenCV والصور",
    q: "An image has a shape of `(720, 1280, 3)`. If it is converted from BGR to grayscale using `cv2.cvtColor()`, its total number of stored values becomes three times smaller, assuming the dimensions remain unchanged.",
    options: [
      "صح (True)",
      "غلط (False)"
    ],
    correct: 0,
    explanation: "صح بالظبط! في الأول الصورة `BGR` فيها `720 * 1280 * 3 = 2,764,800` قيمة مخزنة. لما تتحول لـ `Grayscale` بنفس الأبعاد بتبقى `(720, 1280)` يعني `720 * 1280 = 921,600` قيمة بس، وده أقل بـ `3` مرات بالظبط (التلت) لأن الـ 3 قنوات بقوا قناة واحدة."
  },
  {
    category: "سكشن 1: أساسيات OpenCV والصور",
    q: "The following code always produces a white pixel: `pixel = np.array([255, 255, 255], dtype=np.uint8)` regardless of whether the array represents RGB or BGR.",
    options: [
      "صح (True)",
      "غلط (False)"
    ],
    correct: 0,
    explanation: "صح! لأن القنوات التلاتة كلهم واخدين القيمة القصوى `255`، فسواء قرأتها `RGB` أو `BGR` الترتيب مش هيفرق، وفي الحالتين الأحمر والأخضر والأزرق كلهم `255` وده بيدينا اللون الأبيض الصافي (`White`). ونفس الكلام ينطبق على الأسود `[0, 0, 0]` وأي درجة رمادي فيها القيم التلاتة متساوية."
  },
  {
    category: "سكشن 1: أساسيات OpenCV والصور",
    q: "Consider the following code: `img = np.array([250], dtype=np.uint8); result = img + 10`. The resulting value is guaranteed to be `260` because NumPy automatically converts `uint8` arithmetic into a larger integer type to prevent overflow.",
    options: [
      "صح (True)",
      "غلط (False)"
    ],
    correct: 1,
    explanation: "غلط تماما وده أشهر فخ في `NumPy`! عمليات الجمع والطرح على مصفوفة `uint8` ما بتحولش النوع تلقائيا، بالعكس بيحصل `Overflow / Wrap-around` (باقي القسمة على `256`)، فـ `250 + 10` بتطلع `(260) % 256 = 4` مش `260`! عشان تمنع ده لازم تحوّل الأول لـ `int16` أو `float32` أو تستخدم `cv2.add()` اللي بتعمل `Saturation` (تقف عند `255`)."
  },

  // =========================================================================
  // Section 2: Geometric Transforms, Drawing, HSV & Augmentation (10 questions)
  // =========================================================================
  {
    category: "سكشن 2: التحويلات الهندسية و HSV والـ Augmentation",
    q: "What is the main purpose of image resizing in computer vision?",
    options: [
      "To change the colors of an image.",
      "To adjust image dimensions to meet application or model requirements.",
      "To remove unwanted objects from an image.",
      "To identify objects automatically."
    ],
    correct: 1,
    explanation: "الغرض الأساسي من الـ `Image Resizing` (زي `cv2.resize(img, (width, height))`) هو توحيد وتعديل أبعاد الصورة عشان تناسب متطلبات الموديل (مثلا شبكة عصبية بتقبل `224 x 224` بس) أو التطبيق أو لتقليل وقت المعالجة. وافتكر دايما إن `cv2.resize` بتاخد `(width, height)` عكس `img.shape`!"
  },
  {
    category: "سكشن 2: التحويلات الهندسية و HSV والـ Augmentation",
    q: "What is the main difference between image cropping and image resizing?",
    options: [
      "Cropping changes image colors, while resizing changes brightness.",
      "Cropping selects a specific region, while resizing changes the dimensions of the image.",
      "Both operations always produce the same result.",
      "Resizing removes part of the image, while cropping enlarges it."
    ],
    correct: 1,
    explanation: "الفرق واضح وجوهري: الـ `Cropping` (القص بـ `NumPy slicing`: `img[y1:y2, x1:x2]`) بيقتطع جزء محدد من الصورة (`ROI`) ويرمي الباقي بدون ما يضغط المحتوى، أما الـ `Resizing` فبيحافظ على محتوى الصورة كلها لكن بيكبّر أو يصغّر أبعادها باستخدام الـ `Interpolation`."
  },
  {
    category: "سكشن 2: التحويلات الهندسية و HSV والـ Augmentation",
    q: "A computer vision system needs to detect objects in images. Why might we use image augmentation during training?",
    options: [
      "To delete unnecessary training images.",
      "To create variations of existing images so the model can learn to handle different conditions.",
      "To guarantee 100% model accuracy.",
      "To replace the need for a training dataset."
    ],
    correct: 1,
    explanation: "الـ `Image Augmentation` بنستخدمه أثناء التدريب عشان نولّد نسخ متنوعة من الصور الموجودة (تدوير بسيط، قلب، تغيير إضاءة، قص عشوائي) فالموديل يتعوّد على ظروف مختلفة ويبقى عنده `Generalization` أقوى ويقل الـ `Overfitting`. طبعا ما فيش حاجة بتضمن دقة 100% وما ينفعش يغنينا عن وجود بيانات تدريب أصلية."
  },
  {
    category: "سكشن 2: التحويلات الهندسية و HSV والـ Augmentation",
    q: "A model is trained to recognize traffic signs. Why might horizontal flipping be inappropriate for some traffic-sign datasets?",
    options: [
      "Flipping always reduces image resolution.",
      "Flipping can change the meaning or appearance of signs, making them unrealistic.",
      "Flipping converts images into grayscale.",
      "Flipping removes all objects from the image."
    ],
    correct: 1,
    explanation: "سؤال ذكي ومهم جدا في الشغل الحقيقي: الـ `Horizontal Flip` (`cv2.flip(img, 1)`) مش دايما آمن! في إشارات المرور لو قلبت إشارة 'اتجه يمينا' (`Turn Right`) أفقيا هتتحول لإشارة 'اتجه يسارا' (`Turn Left`) — كده المعنى اتغير تماما والـ Label بقى غلط! ونفس الفكرة مع الحروف والأرقام (زي `b` و `d` أو رقم `2` معكوس)."
  },
  {
    category: "سكشن 2: التحويلات الهندسية و HSV والـ Augmentation",
    q: "What is the main purpose of HSV color space in computer vision?",
    options: [
      "To represent images using only their dimensions.",
      "To separate color information (Hue) from saturation and brightness, making color-based analysis easier.",
      "To increase the resolution of an image.",
      "To convert every image into a binary image automatically."
    ],
    correct: 1,
    explanation: "في `RGB/BGR` اللون والإضاءة متداخلين في التلات قنوات مع بعض، فلو الإضاءة اتغيرت قيم `R, G, B` كلها بتتغير. أما في نظام `HSV` بنفصل نوع اللون نفسه (`Hue`: في `OpenCV` من `0` لـ `179`) عن درجة التشبع (`Saturation`) وعن السطوع (`Value`)، فده بيخلي عزل الألوان بـ `cv2.inRange()` أسهل وأثبت بكتير قدام تغيّر الإضاءة."
  },
  {
    category: "سكشن 2: التحويلات الهندسية و HSV والـ Augmentation",
    q: "What does a binary mask represent in image segmentation?",
    options: [
      "The complete original image with higher brightness.",
      "A selection that identifies which pixels belong to a specified region or color range.",
      "The number of objects in an image.",
      "A resized version of the original image."
    ],
    correct: 1,
    explanation: "الـ `Binary Mask` (زي الناتج من `cv2.inRange()`) هو صورة أبيض وأسود فيها قيمتين بس: `255` (أبيض) للبكسلات اللي بتحقق الشرط أو جوه المنطقة/اللون المطلوب، و `0` (أسود) لباقي البكسلات اللي بره المنطقة. بعدها بنقدر نطبقه على الصورة الأصلية بـ `cv2.bitwise_and()` لعزل الجسم."
  },
  {
    category: "سكشن 2: التحويلات الهندسية و HSV والـ Augmentation",
    q: "You have an image of a person with a bounding box around them. You horizontally flip the image but keep the original bounding-box coordinates. What is the problem?",
    options: [
      "The image will lose its color information.",
      "The bounding box will automatically disappear.",
      "The bounding box will no longer correctly identify the person's location.",
      "The image will return to its original orientation."
    ],
    correct: 2,
    explanation: "لما تقلب الصورة أفقيا (`cv2.flip(img, 1)`) الشخص اللي كان على الشمال هيتنقل لليمين، فلو سبت إحداثيات الـ `Bounding Box` القديمة `(x1, y1, x2, y2)` زي ما هي هتلاقي الصندوق بيشاور على مكان فاضي! الصح إنك تحدّث الإحداثيات الأفقية للمعادلة `(W - x2, y1, W - x1, y2)`."
  },
  {
    category: "سكشن 2: التحويلات الهندسية و HSV والـ Augmentation",
    q: "Drawing a rectangle around an object is considered image augmentation because it creates a new training example.",
    options: [
      "صح (True)",
      "غلط (False)"
    ],
    correct: 1,
    explanation: "غلط وده سؤال صح/غلط مشهور جدا! رسم مستطيلات أو دوائر أو نصوص بـ `cv2.rectangle` و `cv2.putText` ده اسمه توضيح أو تعليق (`Annotation / Visualization`)، مش `Image Augmentation` خالص، لأنه ما بيولدش تنويعة واقعية جديدة للتدريب (بالعكس لو دخلت صور عليها مستطيلات مرسومة للتدريب الموديل هيتبوظ!)."
  },
  {
    category: "سكشن 2: التحويلات الهندسية و HSV والـ Augmentation",
    q: "When an image is rotated or translated, some pixels may move outside the original image boundaries. Border handling determines how these missing areas are filled.",
    options: [
      "صح (True)",
      "غلط (False)"
    ],
    correct: 0,
    explanation: "صح جدا! لما تعمل `Rotation` أو `Translation` (بـ `cv2.warpAffine`) بتظهر فراغات فاضية عند الأطراف اللي اتحركت منها الصورة. طرق معالجة الحدود (`Border Handling`) هي اللي بتحدد نملاها إزاي: بلون ثابت (`BORDER_CONSTANT`)، أو نكرر آخر بكسل (`BORDER_REPLICATE`)، أو نعكس البكسلات (`BORDER_REFLECT` اللي بيكرر الطرف `dcba|abcd|dcba`، أو `BORDER_REFLECT_101` الافتراضي في `OpenCV` بدون تكرار الطرف `dcb|abcd|cba`)."
  },
  {
    category: "سكشن 2: التحويلات الهندسية و HSV والـ Augmentation",
    q: "When applying augmentation to an object detection dataset, the bounding boxes and other spatial labels must be adjusted consistently with the image transformations.",
    options: [
      "صح (True)",
      "غلط (False)"
    ],
    correct: 0,
    explanation: "صح 100%! في مهام زي `Object Detection` أو `Segmentation` أو `Keypoint Detection`، أي تحويل مكاني (`Flip`, `Rotate`, `Crop`, `Resize`, `Translate`) بيتعمل على الصورة لازم يتطبق نفس التحويل بالظبط على الـ `Bounding Boxes` والـ `Masks` عشان الـ Labels تفضل متطابقة مع أماكن الأجسام."
  },

  // =========================================================================
  // Section 3: Smoothing, Thresholding, Morphology & Edge Detection (25 questions)
  // =========================================================================
  {
    category: "سكشن 3: التنعيم والـ Thresholding والمورفولوجي واكتشاف الحواف",
    q: "A `3x3` neighborhood contains eight values of `10` and one value of `100`. What will be the center pixel value after Average Blur?",
    options: [
      "10",
      "37",
      "20",
      "50"
    ],
    correct: 2,
    explanation: "مسألة حسابية سهلة ومضمونة: الـ `Average Blur` بياخد المتوسط الحسابي للـ `9` قيم في نافذة `3x3`. المجموع = `(8 * 10) + 100 = 80 + 100 = 180`. نقسم على `9` يطلع `180 / 9 = 20`. لاحظ إزاي قيمة شاذة واحدة (`100`) شدّت المتوسط من `10` لـ `20`، وده عيب المتوسط قدام الضوضاء الشاذة."
  },
  {
    category: "سكشن 3: التنعيم والـ Thresholding والمورفولوجي واكتشاف الحواف",
    q: "What is the main difference between Gaussian Blur and Average Blur?",
    options: [
      "Gaussian uses only the center pixel.",
      "Gaussian gives more weight to nearby pixels, especially the center.",
      "Average Blur removes all noise.",
      "Average Blur preserves edges better than Gaussian."
    ],
    correct: 1,
    explanation: "الـ `Average Blur` بيدي كل البكسلات في النافذة نفس الوزن بالظبط (`1/k^2`)، سواء كان البكسل في النص أو على الحرف. أما `Gaussian Blur` فبيوزع الأوزان حسب منحنى جاوس: أعلى وزن للبكسل اللي في المركز والأوزان بتقل كل ما بعدنا عنه، وده بيخلي التنعيم أنعم وأكثر طبيعية وبيحافظ على الحواف أحسن من الـ `Average Blur`."
  },
  {
    category: "سكشن 3: التنعيم والـ Thresholding والمورفولوجي واكتشاف الحواف",
    q: "A `3x3` neighborhood contains eight pixels with value `10` and one pixel with value `255`. What will Median Blur produce at the center?",
    options: [
      "37",
      "255",
      "10",
      "127"
    ],
    correct: 2,
    explanation: "الـ `Median Blur` بيرتب الـ `9` قيم تصاعديا: `[10, 10, 10, 10, 10, 10, 10, 10, 255]` وياخد القيمة اللي في النص بالظبط (رقم `5`) اللي هي `10`! عشان كده هو البطل في إزالة ضوضاء الملح والفلفل (`Salt-and-Pepper Noise`). (ولو كنت حسبتها بالـ `Average Blur` كانت هتطلع `(80+255)/9 = 37.2` — وده سبب وجود `37` كفخ في الاختيارات!)."
  },
  {
    category: "سكشن 3: التنعيم والـ Thresholding والمورفولوجي واكتشاف الحواف",
    q: "In Bilateral Filtering, what happens when `sigmaColor` increases?",
    options: [
      "Only the center pixel is considered.",
      "Pixels with larger intensity differences can influence the result more.",
      "The neighborhood becomes smaller.",
      "All edges are automatically removed."
    ],
    correct: 1,
    explanation: "فلتر `Bilateral` عنده معاملين أساسيين: `sigmaSpace` للمسافة المكانية، و `sigmaColor` لفرق الشدة اللونية (`Intensity difference`). كل ما تكبّر `sigmaColor` الفلتر بيتساهل أكتر مع البكسلات اللي لونها مختلف عن المركز ويديها وزن أكبر في التنعيم (فلو كبّرته أوي بيقرب سلوكه من `Gaussian Blur` العادي)."
  },
  {
    category: "سكشن 3: التنعيم والـ Thresholding والمورفولوجي واكتشاف الحواف",
    q: "Consider the following adaptive thresholding parameters: `blockSize = 21`, `C = 5`. What does `blockSize = 21` represent?",
    options: [
      "The maximum pixel intensity.",
      "A `21x21` local neighborhood used to calculate the threshold.",
      "The number of output colors.",
      "The number of iterations."
    ],
    correct: 1,
    explanation: "في `cv2.adaptiveThreshold()`، المعامل `blockSize` (لازم يكون رقم فردي أكبر من `1` زي `11` أو `21`) بيحدد حجم الجوار المحلي (`21x21` بكسل) حوالين كل بكسل عشان نحسب منه الـ `Threshold` الخاص بالبكسل ده بس، بدل ما نستخدم رقم واحد للصورة كلها."
  },
  {
    category: "سكشن 3: التنعيم والـ Thresholding والمورفولوجي واكتشاف الحواف",
    q: "In Adaptive Mean Thresholding, if the local mean is `24.4` and `C = 5`, what is the calculated local threshold?",
    options: [
      "29.4",
      "24.4",
      "19.4",
      "5"
    ],
    correct: 2,
    explanation: "المعادلة الذهبية في `cv2.adaptiveThreshold`: الـ `Threshold` المحلي = `(Local Mean or Gaussian) - C` (بالناقص مش بالزائد!). إذن `T = 24.4 - 5 = 19.4`. اختيار `29.4` ده فخ للي بيجمع بدل ما يطرح."
  },
  {
    category: "سكشن 3: التنعيم والـ Thresholding والمورفولوجي واكتشاف الحواف",
    q: "Which thresholding method automatically selects ONE global threshold based on the image intensity distribution?",
    options: [
      "Adaptive Mean",
      "Manual Threshold",
      "Otsu Thresholding",
      "Adaptive Gaussian"
    ],
    correct: 2,
    explanation: "`Otsu Thresholding` (`cv2.THRESH_OTSU`) بيبص على الـ `Histogram` بتاع الصورة ويحسب تلقائيا قيمة `Threshold` عالمية واحدة (`ONE global threshold`) بتفصل أحسن فصل بين الخلفية والجسم (بتقلل الـ `Within-class variance`). أما `Adaptive Mean` و `Adaptive Gaussian` فبيحسبوا عتبة مختلفة لكل بكسل محليا، والـ `Manual` إنت اللي بتختار الرقم بإيدك."
  },
  {
    category: "سكشن 3: التنعيم والـ Thresholding والمورفولوجي واكتشاف الحواف",
    q: "A `3x3` erosion kernel is applied to a binary image. What condition must be satisfied for the output pixel to remain white?",
    options: [
      "At least one pixel under the kernel must be white.",
      "All nine positions under the kernel must be white.",
      "The center pixel must be black.",
      "The kernel must contain different values."
    ],
    correct: 1,
    explanation: "افتكر الفرق بين `Erosion` و `Dilation` بكلمتين: الـ `Erosion` (التآكل) صارم جدا — لازم **كل** الـ `9` بكسلات اللي تحت الـ `3x3 kernel` يكونوا أبيض (`1`) عشان البكسل يفضل أبيض، ولو فيه بكسل واحد أسود بيتقلب أسود (زي عملية `AND`). أما 'على الأقل بكسل واحد أبيض' فده شرط الـ `Dilation` (`OR`)."
  },
  {
    category: "سكشن 3: التنعيم والـ Thresholding والمورفولوجي واكتشاف الحواف",
    q: "Sobel X uses `dx = 1` and `dy = 0`. Which type of edge does it mainly detect?",
    options: [
      "Horizontal edges",
      "Vertical edges",
      "Circular edges only",
      "No edges"
    ],
    correct: 1,
    explanation: "تريكة دايما بتتكرر في الامتحانات: `Sobel X` (`dx=1, dy=0`) بيقيس التغيّر في الإضاءة وإنت ماشي أفقيا (يمين وشمال على محور `X`). وإمتى بيحصل تغيّر مفاجئ وإنت ماشي أفقيا؟ لما تخبط في حافة واقفة عموديا (`Vertical edge`)! والعكس مع `Sobel Y` (`dx=0, dy=1`) اللي بيكشف الحواف الأفقية (`Horizontal edges`)."
  },
  {
    category: "سكشن 3: التنعيم والـ Thresholding والمورفولوجي واكتشاف الحواف",
    q: "If `Sobel X = 30` and `Sobel Y = 40`, what is the gradient magnitude?",
    options: [
      "70",
      "10",
      "50",
      "1200"
    ],
    correct: 2,
    explanation: "قانون مقدار التدرج (`Gradient Magnitude`) هو نفسه فيثاغورس: `G = sqrt(Gx^2 + Gy^2) = sqrt(30^2 + 40^2) = sqrt(900 + 1600) = sqrt(2500) = 50`. مثلث `3-4-5` المشهور مضروب في `10`! (`70` دي جمعهم، `10` طرحهم، `1200` ضربهم — كلهم غلط)."
  },
  {
    category: "سكشن 3: التنعيم والـ Thresholding والمورفولوجي واكتشاف الحواف",
    q: "In `add_gaussian_noise()`, the image is converted with `.astype(np.float32)` BEFORE adding noise, and `np.clip` is applied afterwards. What is the main reason for the `float32` conversion?",
    options: [
      "`cv2.imshow` only displays `float32` images",
      "To avoid `uint8` wraparound (e.g., `250 + 10` becoming `4`) before clipping",
      "Gaussian noise can only be generated for float arrays",
      "It makes the noise have zero mean"
    ],
    correct: 1,
    explanation: "لو جمعت ضوضاء موجبة أو سالبة على صورة `uint8` مباشرة، أي رقم هيعدي `255` هيلف ويرجع من الصفر (`250 + 10 -> 4`) وأي رقم هينزل تحت الصفر هيلف ويروح عند `255` (`5 - 10 -> 251`)! وبكده `np.clip(0, 255)` بعدها مش هيلحق ينقذك لأن الكارثة حصلت خلاص. عشان كده بنحوّل لـ `float32` الأول، نجمع الضوضاء بأمان، نعمل `np.clip(..., 0, 255)`، وبعدين نرجّعها `uint8`."
  },
  {
    category: "سكشن 3: التنعيم والـ Thresholding والمورفولوجي واكتشاف الحواف",
    q: "A `5x5` median filter slides over an area where some pixels in the window are salt noise (`255`) and the rest are clean. What is the MAXIMUM number of salt pixels in a window for which the output is still guaranteed to be a clean pixel value?",
    options: [
      "12",
      "6",
      "2",
      "13"
    ],
    correct: 0,
    explanation: "قاعدة خطيرة ومهمة جدا للفاينل: نافذة `5x5` فيها `25` بكسل، فالوسيط (`Median`) هو العنصر رقم `13` بعد الترتيب التصاعدي. بما إن ضوضاء الملح (`255`) بتتجمع في آخر الترتيب، عشان نضمن إن العنصر رقم `13` يفضل نضيف لازم يكون عندنا على الأقل `13` بكسل نضيف، وبالتالي أقصى عدد مسموح به من بكسلات الملح هو `25 - 13 = 12` بكسل! (لو بقوا `13` بكسل ملح، رقم `13` نفسه هيبقى `255`). القانون العام لأي نافذة `k x k` فردية: `floor(k^2 / 2)` (فـ `3x3` أقصى عدد `4`، و `5x5` أقصى عدد `12`)."
  },
  {
    category: "سكشن 3: التنعيم والـ Thresholding والمورفولوجي واكتشاف الحواف",
    q: "In `cv2.GaussianBlur(img, (5, 5), 0)`, passing `sigma = 0` means OpenCV computes sigma automatically from the kernel size.",
    options: [
      "صح (True)",
      "غلط (False)"
    ],
    correct: 0,
    explanation: "صح! ناس كتير بتتلخبط وتفتكر `sigmaX = 0` معناها 'ما تعملش تنعيم'، لكن في `OpenCV` لما تمرر `0` للـ `sigma` ده معناه: 'يا OpenCV احسب قيمة `sigma` المناسبة أوتوماتيكيا من حجم الـ kernel `(5, 5)`'."
  },
  {
    category: "سكشن 3: التنعيم والـ Thresholding والمورفولوجي واكتشاف الحواف",
    q: "The uneven-light document has a horizontal background ramp of about `60` (left) to `160` (right), with text at intensity `20`. What does a GLOBAL threshold of `120` (`THRESH_BINARY`) produce?",
    options: [
      "The left ~60% is entirely black (text lost there); only the right portion shows black text on white",
      "The text becomes white and the background black everywhere",
      "Clean black text on white background across the whole image",
      "The whole image becomes white"
    ],
    correct: 0,
    explanation: "احسبها بالمنطق والرياضة: الخلفية بتتدرج خطيا من `60` في الشمال لـ `160` في اليمين (يعني مدى `100` درجة). العتبة `120` بتقع عند `(120 - 60) / (160 - 60) = 60%` من عرض الصفحة! في أول `60%` على الشمال، الخلفية (`60` لـ `120`) والنص (`20`) الاتنين `<= 120`، فـ `THRESH_BINARY` هيخليهم كلهم أسود (`0`) والنص هيختفي تماما! أما في الـ `40%` اللي على اليمين، الخلفية `> 120` (أبيض) والنص `20 <= 120` (أسود) فيظهر نص أسود على خلفية بيضاء. وده السبب إننا بنحتاج `Adaptive Thresholding` في الإضاءة غير المتساوية."
  },
  {
    category: "سكشن 3: التنعيم والـ Thresholding والمورفولوجي واكتشاف الحواف",
    q: "`cv2.adaptiveThreshold` uses `T = (local mean) - C`, and `THRESH_BINARY` outputs `255` if `pixel > T`. On a perfectly flat background region, what changes if `C = 5` is replaced by `C = -5`?",
    options: [
      "The function raises an error because `C` must be positive",
      "Nothing, the flat region stays white",
      "The flat region becomes black because `pixel > mean + 5` is false",
      "The flat region becomes white and the text disappears"
    ],
    correct: 2,
    explanation: "فخ رهيب وعميق جدا! في منطقة خلفية مسطحة تماما، قيمة البكسل بتساوي الـ `local mean`. لما `C = +5`: العتبة `T = mean - 5`، وشرط `THRESH_BINARY` هو `mean > mean - 5` وده صح -> فالناتج `255` (أبيض). لكن لما نغير `C = -5` (وده مسموح في `OpenCV` وما بيطلعش error!): العتبة بتبقى `T = mean - (-5) = mean + 5`، فالشرط `mean > mean + 5` بيبقى غلط -> فالناتج `0` والمنطقة المسطحة كلها بتقلب **أسود**!"
  },
  {
    category: "سكشن 3: التنعيم والـ Thresholding والمورفولوجي واكتشاف الحواف",
    q: "A white rectangle contains a `12x12` black hole and an `8`-pixel-wide black vertical gap. You apply `cv2.MORPH_CLOSE` with `np.ones((10, 10))`. What is the result?",
    options: [
      "Both the hole and the gap are filled",
      "The gap is filled, but the `12x12` hole remains",
      "Neither is filled; closing only removes white noise",
      "The hole is filled, but the gap remains"
    ],
    correct: 1,
    explanation: "تخيل خطوتين `MORPH_CLOSE` (`Dilation` ثم `Erosion`) مع kernel حجمه `10x10`: في خطوة الـ `Dilation` الأبيض بيتمدد من الناحيتين فيقدر يلمس بعضه ويسد الفجوة اللي عرضها `8` بكسل (لأن `8 < 10`)، وبعدها الـ `Erosion` ما يقدرش يفتحها تاني لأنها اتسدت بالكامل. أما الثقب الأسود اللي مقاسه `12x12` (أكبر من `10`) فالـ `Dilation` هيصغّره بس مش هيلحق يسده بالكامل، فييجي الـ `Erosion` يرجّعه مفتوح تاني! إذن الفجوة بتتسد والثقب بيفضل موجود."
  },
  {
    category: "سكشن 3: التنعيم والـ Thresholding والمورفولوجي واكتشاف الحواف",
    q: "Why does the notebook compute Sobel with `cv2.CV_64F` and only then call `cv2.convertScaleAbs`, instead of using `cv2.CV_8U` directly as the output depth?",
    options: [
      "`CV_64F` removes noise automatically",
      "`CV_8U` makes the Sobel kernel `5x5` instead of `3x3`",
      "`CV_8U` cannot represent negative gradients, so dark-to-bright vs bright-to-dark transitions in one direction would be clipped to `0` and lost",
      "`CV_8U` Sobel is slower"
    ],
    correct: 2,
    explanation: "قاعدة أساسية في المشتقات (`Sobel / Laplacian`): لما تنتقل من غامق لفاتح المشتقة بتكون موجبة، لكن لما تنتقل من فاتح لغامق المشتقة بتكون **سالبة**! لو حسبت `Sobel` مباشرة بـ `cv2.CV_8U` (اللي ما بيقبلش سوالب)، كل التدرجات السالبة هتتقص لصفر (`0`) وتضيع نص الحواف! عشان كده بنحسبه في `cv2.CV_64F` عشان نحتفظ بالسالب، وبعدين نعمل `cv2.convertScaleAbs()` ياخد القيمة المطلقة ويحوّل لـ `uint8`."
  },
  {
    category: "سكشن 3: التنعيم والـ Thresholding والمورفولوجي واكتشاف الحواف",
    q: "`cv2.Sobel(img, cv2.CV_64F, 0, 1)` gives its strongest response on the LEFT and RIGHT sides of the rectangle in the test image.",
    options: [
      "صح (True)",
      "غلط (False)"
    ],
    correct: 1,
    explanation: "غلط! ركّز في المعاملين `(dx=0, dy=1)`: ده معناه `Sobel Y` (المشتقة الرأسية)! و `Sobel Y` بيكشف التغيّر الرأسي يعني الحواف الأفقية — اللي هما الضلع **العلوي والسفلي** (`TOP and BOTTOM`) للمستطيل، مش اليمين والشمال! اليمين والشمال دول حواف رأسية فبيكشفهم `Sobel X` (`dx=1, dy=0`)."
  },
  {
    category: "سكشن 3: التنعيم والـ Thresholding والمورفولوجي واكتشاف الحواف",
    q: "In Canny's hysteresis step with thresholds `(50, 150)`, what happens to a pixel whose gradient magnitude is `100` (after non-maximum suppression)?",
    options: [
      "It is kept only if it is connected to a strong edge pixel (above `150`)",
      "It is always discarded",
      "It is kept only if it is connected to a pixel below `50`",
      "It is always kept as an edge"
    ],
    correct: 0,
    explanation: "في مرحلة الـ `Hysteresis Thresholding` في `Canny` عندنا عتبتين: تحت `50` بيترمي فورا (مش حافة)، فوق `150` بيتقبل فورا (`Strong Edge`). أما القيمة `100` فواقعة بين الاتنين (`50 <= 100 <= 150`) فاسمها حافة ضعيفة (`Weak Edge`)؛ مصيرها بيتحدد بالاتصال: لو متصلة بحافة قوية (`> 150`) بتتقبل وتفضل، ولو معزولة لوحدها بتترمي كضوضاء."
  },
  {
    category: "سكشن 3: التنعيم والـ Thresholding والمورفولوجي واكتشاف الحواف",
    q: "Why does a bilateral filter smooth noise while preserving edges better than Gaussian blur?",
    options: [
      "It applies a Gaussian blur and then a Canny edge detector",
      "It only filters pixels whose intensity equals `0` or `255`",
      "Its weights depend on both spatial distance AND intensity difference, so pixels across an edge get low weight",
      "It uses the median of the neighborhood instead of a weighted average"
    ],
    correct: 2,
    explanation: "عبقرية الـ `Bilateral Filter` إنه بيدمج وزنين مع بعض: القرب المكاني (`Spatial Distance`) + التشابه في شدة اللون (`Intensity Difference`). فلما ييجي عند حافة بين جسم غامق وخلفية فاتحة، البكسلات اللي على الناحية التانية من الحافة لونها مختلف جدا فبتاخد وزن شبه صفر وما بتتخلطش مع المركز — فتفضل الحافة حادة والمنطقة الناعمة تتنعّم!"
  },
  {
    category: "سكشن 3: التنعيم والـ Thresholding والمورفولوجي واكتشاف الحواف",
    q: "Increasing the Bilateral Filter's `sigmaSpace` allows pixels farther away spatially to have more influence on the filtering result.",
    options: [
      "صح (True)",
      "غلط (False)"
    ],
    correct: 0,
    explanation: "صح! معامل `sigmaSpace` بيتحكم في مدى التأثير المكاني للـ `Bilateral Filter`؛ كل ما نزوده، البكسلات الأبعد مكانيا عن المركز بتاخد وزن أكبر وتشارك في تنعيمه (طبعا بشرط تكون ألوانها قريبة حسب `sigmaColor`)."
  },
  {
    category: "سكشن 3: التنعيم والـ Thresholding والمورفولوجي واكتشاف الحواف",
    q: "Otsu Thresholding works as adaptive thresholding.",
    options: [
      "صح (True)",
      "غلط (False)"
    ],
    correct: 1,
    explanation: "غلط وده فخ مشهور! صح إن `Otsu` ذكي وبيختار العتبة **أوتوماتيك** بدل ما تكتبها بإيدك، لكنه في الآخر بيطلع رقم **واحد عالمي (`Global Threshold`)** بيتطبق على الصورة كلها، مش بيحسب عتبة محلية مختلفة لكل منطقة زي `Adaptive Thresholding`."
  },
  {
    category: "سكشن 3: التنعيم والـ Thresholding والمورفولوجي واكتشاف الحواف",
    q: "Dilation expands white foreground regions because only one white pixel under the kernel is enough to produce a white output pixel.",
    options: [
      "صح (True)",
      "غلط (False)"
    ],
    correct: 0,
    explanation: "صح 100%! الـ `Dilation` (التمدد) بيشتغل زي عملية `OR` المنطقية: يكفي وجود بكسل واحد بس أبيض (`1`) تحت الـ `Kernel` عشان البكسل الناتج يبقى أبيض، وده بيخلّي الأجسام البيضاء تكبر وتتخن وتوصل الشقوق الصغيرة."
  },
  {
    category: "سكشن 3: التنعيم والـ Thresholding والمورفولوجي واكتشاف الحواف",
    q: "Laplacian uses the second derivative to detect rapid intensity changes, and it can also respond to image noise.",
    options: [
      "صح (True)",
      "غلط (False)"
    ],
    correct: 0,
    explanation: "صح جدا! `Laplacian` بيحسب المشتقة التانية (`Second Derivative`) في كل الاتجاهات مرة واحدة، وبما إن الضوضاء فيها تغيرات سريعة ومفاجئة في الشدة، المشتقة التانية حساسة جدا للضوضاء؛ عشان كده في الشغل العملي دايما بنعمل `Gaussian Blur` الأول قبل `Laplacian` (واللي معروف بـ `LoG`: `Laplacian of Gaussian`)."
  },
  {
    category: "سكشن 3: التنعيم والـ Thresholding والمورفولوجي واكتشاف الحواف",
    q: "In Canny Edge Detection, weak edges are always removed, even when they are connected to strong edges.",
    options: [
      "صح (True)",
      "غلط (False)"
    ],
    correct: 1,
    explanation: "غلط! الفكرة كلها من الـ `Hysteresis` في `Canny` إن الحواف الضعيفة (`Weak Edges`) **بتفضل وبتتقبل** لو كانت متصلة بحافة قوية (`Strong Edge`) لأنها غالبا امتداد لحافة حقيقية، وبتتحذف بس لو كانت معزولة لوحدها."
  },

  // =========================================================================
  // Section 4: Custom Spatial Filters (LPF/HPF) & Video Processing (20 questions)
  // =========================================================================
  {
    category: "سكشن 4: الفلاتر المكانية (LPF / HPF) ومعالجة الفيديو",
    q: "What does a low-pass filter (`LPF`) do to an image?",
    options: [
      "Keeps rapid intensity changes and removes smooth regions",
      "Keeps gradual intensity variations and reduces rapid changes",
      "Converts the image to binary",
      "Increases image resolution"
    ],
    correct: 1,
    explanation: "من اسمه `Low-Pass Filter`: بيعدّي الترددات المكانية المنخفضة (المناطق الناعمة والتدرجات البطيئة في الإضاءة) وبيقلل أو ينعّم الترددات العالية (التغيرات السريعة زي الضوضاء والحواف الحادة). عشان كده فلاتر التنعيم زي `Average` و `Gaussian` هي `LPF`."
  },
  {
    category: "سكشن 4: الفلاتر المكانية (LPF / HPF) ومعالجة الفيديو",
    q: "Why does a high-pass filter also highlight noise?",
    options: [
      "Noise is always brighter than the edges",
      "Noise consists of rapid pixel-to-pixel changes, which an HPF responds to",
      "HPFs only work on noisy images",
      "Noise is a low spatial frequency"
    ],
    correct: 1,
    explanation: "الـ `High-Pass Filter (HPF)` مش بيفهم يعني إيه 'حافة كائن' ويعني إيه 'ضوضاء'؛ هو رياضيا بيكبّر أي تغيّر سريع ومفاجئ من بكسل للتاني (تردد مكاني عالي). وبما إن الضوضاء عبارة عن قفزات سريعة وعشوائية بين البكسلات، الـ `HPF` بيستجيب ليها ويبرزها هي كمان مع الحواف!"
  },
  {
    category: "سكشن 4: الفلاتر المكانية (LPF / HPF) ومعالجة الفيديو",
    q: "What problem arises at the image borders when applying a filter?",
    options: [
      "The kernel becomes larger",
      "Some neighboring pixels fall outside the image and must be handled somehow",
      "The image changes into grayscale",
      "The kernel flips automatically"
    ],
    correct: 1,
    explanation: "لما تحط مركز الـ `Kernel` (مثلا `3x3` أو `5x5`) على بكسل موجود في أول صف أو أول عمود في الصورة، هتلاقي جزء من جيرانه بيقع **بره حدود الصورة** أصلا! عشان كده بنحتاج استراتيجيات معالجة الحدود (`Border Handling`) زي `Zero Padding` أو `Replicate` أو `Reflect`."
  },
  {
    category: "سكشن 4: الفلاتر المكانية (LPF / HPF) ومعالجة الفيديو",
    q: "Why is thresholding applied after a derivative edge detector such as Sobel?",
    options: [
      "To turn the continuous gradient map into a binary map of edges and non-edges",
      "To increase the gradient magnitude of every pixel",
      "To blur the image",
      "To change the image color space"
    ],
    correct: 0,
    explanation: "ناتج `Sobel` (مقدار التدرج `Gradient Magnitude`) بيكون خريطة بقيم متدرجة مستمرة (من `0` لـ `255`) فيها حواف قوية وحواف ضعيفة وضوضاء خفيفة. بنطبق عليها `Thresholding` عشان نحسم القرار ونحولها لخريطة ثنائية (`Binary Map`) واضحة: يا إما ده بكسل حافة (`255`) يا إما لأ (`0`)."
  },
  {
    category: "سكشن 4: الفلاتر المكانية (LPF / HPF) ومعالجة الفيديو",
    q: "In a video, what is a \"frame\"?",
    options: [
      "A compressed audio segment",
      "A single still image in a sequence displayed over time",
      "The video's file name",
      "The video's resolution setting"
    ],
    correct: 1,
    explanation: "الفيديو في حقيقته ما هو إلا سلسلة متتالية من الصور الثابتة اللي بتتعرض ورا بعض بسرعة عالية (مثلا `25` أو `30` صورة في الثانية `FPS`) فتدي العين إحساس الحركة. كل صورة ثابتة واحدة في السلسلة دي اسمها `Frame`، وبتتعامل معاها في `OpenCV` كأنها صورة `NumPy` عادية تماما!"
  },
  {
    category: "سكشن 4: الفلاتر المكانية (LPF / HPF) ومعالجة الفيديو",
    q: "Why does `cv2.VideoCapture(0)` usually fail to access your laptop webcam in Google Colab?",
    options: [
      "Colab does not support OpenCV",
      "Colab runs Python on a remote computer, not on your device",
      "Webcams cannot record video",
      "FPS must be set first"
    ],
    correct: 1,
    explanation: "لأن كود البايثون في `Google Colab` بيتنفذ على سيرفر سحابي بعيد عند جوجل (`Remote cloud server`) مش على اللابتوب بتاعك! فلما تكتب `cv2.VideoCapture(0)` هو بيدوّر على كاميرا متوصلة بالسيرفر ومش بيلاقي حاجة. عشان تستخدم كاميرتك يا إما تشغّل سكريبت محلي (`local Python`) يا إما تلتقط من المتصفح بـ `JavaScript`."
  },
  {
    category: "سكشن 4: الفلاتر المكانية (LPF / HPF) ومعالجة الفيديو",
    q: "An averaging kernel is an example of a low-pass filter.",
    options: [
      "صح (True)",
      "غلط (False)"
    ],
    correct: 0,
    explanation: "صح! الـ `Averaging Kernel` (اللي كل عناصره موجبة ومجموعها `1` زي `1/9` في `3x3`) بينعّم التغيرات السريعة ويحافظ على التدرجات البطيئة، وده التعريف الدقيق للـ `Low-Pass Filter (LPF)`."
  },
  {
    category: "سكشن 4: الفلاتر المكانية (LPF / HPF) ومعالجة الفيديو",
    q: "Applying a high-pass kernel to a perfectly flat (constant) region of an image produces a large output value.",
    options: [
      "صح (True)",
      "غلط (False)"
    ],
    correct: 1,
    explanation: "غلط تماما! أوزان الـ `High-Pass Kernel` مجموعها بيساوي **صفر (`0`)** (مثلا مركز `4` و `4` جيران قيمتهم `-1`). فلما تطبقه على منطقة مسطحة كلها قيمة ثابتة (لتكن `100`) الناتج هيكون `100 * (4 - 1 - 1 - 1 - 1) = 100 * 0 = 0`! يعني بيطلع صفر مش قيمة كبيرة."
  },
  {
    category: "سكشن 4: الفلاتر المكانية (LPF / HPF) ومعالجة الفيديو",
    q: "Using `ddepth=-1` with an 8-bit image means negative or very large results get clipped to the range `0-255`.",
    options: [
      "صح (True)",
      "غلط (False)"
    ],
    correct: 0,
    explanation: "صح! في `cv2.filter2D(img, ddepth=-1, kernel)` قيمة `ddepth=-1` معناها إن الصورة الناتجة هيكون ليها نفس عمق البيانات بتاع الصورة الأصلية (`uint8`). وبما إن `OpenCV` بيعمل `Saturation / Clipping`، أي قيمة سالبة هتتحول لـ `0` وأي قيمة أكبر من `255` هتتقص عند `255`. عشان كده لما الفلتر يكون فيه أوزان سالبة بنستخدم `cv2.CV_32F` أو `cv2.CV_64F`."
  },
  {
    category: "سكشن 4: الفلاتر المكانية (LPF / HPF) ومعالجة الفيديو",
    q: "`LPF` and `HPF` are specific OpenCV functions that you call directly in code.",
    options: [
      "صح (True)",
      "غلط (False)"
    ],
    correct: 1,
    explanation: "غلط! ما فيش أي دوال في `OpenCV` اسمها `cv2.LPF()` أو `cv2.HPF()`. دول تصنيفات ومفاهيم نظرية لسلوك الفلتر (هل بيعدي الترددات المنخفضة ولا العالية)، وإحنا بنطبقهم في الكود باستخدام `cv2.filter2D()` مع kernel مناسب أو دوال جاهزة زي `cv2.blur` و `cv2.GaussianBlur` و `cv2.Laplacian`."
  },
  {
    category: "سكشن 4: الفلاتر المكانية (LPF / HPF) ومعالجة الفيديو",
    q: "A white square on a black background and the same white pixels scattered randomly over a black background contain the same pixels but arranged differently. What does this show about color histograms?",
    options: [
      "They would have very different histograms because the shapes differ",
      "Histograms only work on grayscale images, so no comparison is possible",
      "They can have identical histograms, because a histogram records how many pixels have each value but discards where they are",
      "Histograms encode object shape, so they would clearly separate the two"
    ],
    correct: 2,
    explanation: "أهم خاصية (وعيب) في الـ `Color Histogram`: إنه بيعُد بس كام بكسل عنده كل لون أو شدة إضاءة، وبيرمي تماما المعلومات المكانية (`Spatial arrangement / layout`)! عشان كده صورتين مختلفتين تماما في الشكل — مربع أبيض منظم مقابل نفس عدد البكسلات البيضاء مبعثرة عشوائيا — هيكون ليهم نفس الـ `Histogram` بالمللي."
  },
  {
    category: "سكشن 4: الفلاتر المكانية (LPF / HPF) ومعالجة الفيديو",
    q: "`HOG` learns the best features from the training data automatically, in the same way a deep learning model does.",
    options: [
      "صح (True)",
      "غلط (False)"
    ],
    correct: 1,
    explanation: "غلط! الـ `HOG` (`Histogram of Oriented Gradients`) هو ميزة مصممة يدويا (`Hand-crafted Feature`) بمعادلات رياضية ثابتة (تدرجات وزوايا داخل خلايا وبلوكات)، ما بيتعلمش الميزات تلقائيا من البيانات زي شبكات التعلم العميق (`CNNs / Deep Learning`)."
  },
  {
    category: "سكشن 4: الفلاتر المكانية (LPF / HPF) ومعالجة الفيديو",
    q: "Suppose you flatten images of different sizes into vectors and feed them to a standard ML classifier. What is the fundamental problem?",
    options: [
      "The classifier can only handle grayscale vectors",
      "Larger images always get higher labels",
      "Flattening removes all the color information",
      "The vectors would have different lengths, but the model expects a fixed number of input features."
    ],
    correct: 3,
    explanation: "نماذج الـ `Machine Learning` التقليدية (زي `SVM`, `Logistic Regression`, `Random Forest`) بتستقبل مصفوفة `X` عدد أعمدتها (`Features`) ثابت لكل العينات. لو فردت (`Flatten`) صورة `32x32x3` هتطلع `3,072` رقم، ولو فردت صورة `128x128x3` هتطلع `49,152` رقم! الموديل هيرفض يشتغل لأن أطوال الـ `Feature Vectors` مش متساوية — وده السبب إننا بنعمل `Resize` لحجم موحد الأول."
  },
  {
    category: "سكشن 4: الفلاتر المكانية (LPF / HPF) ومعالجة الفيديو",
    q: "Why do different border-handling methods (zero padding, replicate, reflect) matter for filtering?",
    options: [
      "They convert the image to grayscale at the edges",
      "They decide whether the kernel is flipped",
      "They change the output for every pixel in the image equally",
      "They only affect pixels near the image boundary, where part of the neighborhood lies outside the image and must be guessed"
    ],
    correct: 3,
    explanation: "البكسلات الداخلية في وسط الصورة جيرانها كلهم موجودين جوه الصورة، فطريقة الـ `Border Handling` مش بتأثر عليها إطلاقا! تأثيرها محصور بس في البكسلات القريبة من حواف وأطراف الصورة اللي جزء من نافذة الفلتر عندها بيطلع بره حدود الصورة ولازم نخمّن قيمه (أصفار أو تكرار أو انعكاس)."
  },
  {
    category: "سكشن 4: الفلاتر المكانية (LPF / HPF) ومعالجة الفيديو",
    q: "Because `filter2D` applies correlation (the kernel is not flipped), its result is identical to true convolution for symmetric kernels such as an averaging kernel.",
    options: [
      "صح (True)",
      "غلط (False)"
    ],
    correct: 0,
    explanation: "صح 100%! الفرق الوحيد بين الـ `Convolution` والـ `Correlation` هو إن الـ `Convolution` بيقلب الـ `Kernel` `180` درجة (أفقيا ورأسيا) قبل الضرب. فلما يكون الـ `Kernel` متماثل (`Symmetric`) زي `Average` أو `Gaussian` أو `Laplacian`، قلبه `180` درجة بيدي نفس الـ `Kernel` بالظبط، وبالتالي ناتج `cv2.filter2D` (`Correlation`) بيطابق الـ `Convolution` الحقيقي تماما!"
  },
  {
    category: "سكشن 4: الفلاتر المكانية (LPF / HPF) ومعالجة الفيديو",
    q: "The sharpening kernel has a center weight of `5` and four neighbors of `-1`, while the Laplacian-style high-pass kernel has center `4` and four neighbors of `-1`. Why does sharpening keep flat regions unchanged but the high-pass kernel turns them to about zero?",
    options: [
      "Sharpening works only on edges and ignores flat regions",
      "The high-pass kernel ignores the center pixel",
      "Sharpening is a low-pass filter and the other is a high-pass filter",
      "Sharpening weights sum to `1`, so a constant area keeps its value; high-pass weights sum to `0`, so a constant area cancels out."
    ],
    correct: 3,
    explanation: "قاعدة مجموع أوزان الـ `Kernel` السحرية! في منطقة مسطحة قيمتها `V`: الناتج دايما بيساوي `V * (مجموع الأوزان)`. في فلتر الـ `Sharpening` المجموع = `5 - 1 - 1 - 1 - 1 = 1`، فالناتج = `1 * V = V` (المنطقة المسطحة بتفضل زي ما هي والحواف بتتقوى). أما في الـ `Laplacian HPF` المجموع = `4 - 1 - 1 - 1 - 1 = 0`، فالناتج = `0 * V = 0` (المناطق المسطحة بتختفي وتبقى سوداء وتفضل الحواف بس)."
  },
  {
    category: "سكشن 4: الفلاتر المكانية (LPF / HPF) ومعالجة الفيديو",
    q: "Why does a high-pass filter highlight noise as well as edges?",
    options: [
      "Because noise usually consists of rapid pixel-to-pixel changes, which are high spatial frequencies, and the filter responds to any rapid change",
      "Because noise is always brighter than edges",
      "Because high-pass filters can tell which changes come from real details",
      "Because high-pass filters blur the image, making noise visible"
    ],
    correct: 0,
    explanation: "التكرار بيعلّم الشطار: الـ `High-Pass Filter` بيستجيب لأي تردد مكاني عالي (`High Spatial Frequency`) يعني أي تغيّر سريع بين بكسل واللي جنبه. الضوضاء فيها تغيرات سريعة ومفاجئة بالظبط زي الحواف، والفلتر ما عندوش ذكاء يفرق بين الاتنين، فبيبرز الضوضاء مع الحواف! وعشان كده بننعّم الصورة الأول بـ `Gaussian` قبل ما نكشف الحواف."
  },
  {
    category: "سكشن 4: الفلاتر المكانية (LPF / HPF) ومعالجة الفيديو",
    q: "After computing a gradient-magnitude map, you threshold it to get edges. What is the trade-off in choosing the threshold?",
    options: [
      "Too low: real edges are lost. Too high: noise is marked as edges",
      "The threshold has no effect on which pixels are edges",
      "Too low: noise and shading are marked as edges. Too high: weak but real edges are lost",
      "A higher threshold always gives thicker edges"
    ],
    correct: 2,
    explanation: "المفاضلة الكلاسيكية (`Trade-off`) في اختيار العتبة: لو العتبة قليلة أوي (`Too low`)، أي ضوضاء خفيفة أو تدرج ظل بسيط هيعدّي العتبة ويظهر كحافة مزيفة (`False Positives`). ولو العتبة عالية أوي (`Too high`)، هتمسح الضوضاء فعلا لكن كمان هتضيّع الحواف الحقيقية الضعيفة (`False Negatives`). وده اللي حلّه `Canny` باستخدام عتبتين مع `Hysteresis`."
  },
  {
    category: "سكشن 4: الفلاتر المكانية (LPF / HPF) ومعالجة الفيديو",
    q: "A video contains `450` frames and is reported at `25 FPS`. You process every frame and save a new video from all `450` frames, but set the output playback rate to `50 FPS`. What happens?",
    options: [
      "Both last `18 s`, because FPS does not affect duration",
      "The original lasts `18 s`, and the output lasts `9 s`, so it plays at double speed",
      "The output has `900` frames and lasts `18 s`",
      "The original lasts `9 s`, and the output lasts `18 s`"
    ],
    correct: 1,
    explanation: "احسبها بقانون المدة: `Duration = Frame Count / FPS`. الفيديو الأصلي مدته = `450 / 25 = 18` ثانية. لما تحفظ نفس الـ `450` فريم بس تخلي الـ `VideoWriter` يعرضهم بسرعة `50 FPS` (ضعف السرعة)، المدة الجديدة هتبقى = `450 / 50 = 9` ثواني بس! يعني الفيديو هيشتغل بضعف السرعة (`2x Fast-Forward`) بدون ما يزود أي فريمات."
  },
  {
    category: "سكشن 4: الفلاتر المكانية (LPF / HPF) ومعالجة الفيديو",
    q: "The FPS and frame count reported by a video file can always be treated as exact, guaranteed truth.",
    options: [
      "صح (True)",
      "غلط (False)"
    ],
    correct: 1,
    explanation: "غلط! الـ `Metadata` اللي بترجعها `cap.get(cv2.CAP_PROP_FPS)` أو `CAP_PROP_FRAME_COUNT` ممكن تبقى تقريبية أو حتى ترجع `0` في بعض صيغ الفيديو والـ `Codecs` أو فيديوهات الـ `Variable Frame Rate (VFR)` أو البث المباشر. عشان كده في الشغل العملي دايما بنحط fallback (زي `fps = cap.get(...) or 30.0`) ونعد الفريمات بنفسنا جوه الـ `while` loop لو محتاجين العدد الدقيق."
  },

  // =========================================================================
  // Section 5: Feature Extraction & Image Classification (10 questions)
  // =========================================================================
  {
    category: "سكشن 5: استخراج الميزات (Feature Extraction) وتصنيف الصور",
    q: "What is the main purpose of feature extraction in machine learning?",
    options: [
      "To increase the image file size.",
      "To represent an image using numerical information that a machine learning model can process.",
      "To change the image into a different file format.",
      "To remove all colors from an image."
    ],
    correct: 1,
    explanation: "نماذج الـ `Machine Learning` ما بتفهمش 'صور' بشكلها الخام على طول كمعاني؛ هي بتفهم أرقام ومنظمات (`Feature Vectors`). فدور الـ `Feature Extraction` هو تحويل الصورة لمجموعة أرقام معبّرة (زي ألوان، حواف، أشكال، `HOG`) يقدر الموديل يتدرب عليها ويميز بين الكلاسات."
  },
  {
    category: "سكشن 5: استخراج الميزات (Feature Extraction) وتصنيف الصور",
    q: "Why do we resize images to a standard dimension before extracting features?",
    options: [
      "To make all images have the same background.",
      "To improve image brightness.",
      "To ensure that images have consistent dimensions and feature-vector sizes.",
      "To remove unnecessary objects from images."
    ],
    correct: 2,
    explanation: "زي ما قلنا في سكشن 4: ميزات زي الـ `Flattened Pixels` أو الـ `HOG` طول الـ `Feature Vector` بتاعها بيعتمد مباشرة على أبعاد الصورة! فلو الصور في الـ Dataset بمقاسات مختلفة، لازم نوحّد أبعادها بـ `Resize` (مثلا `128x128` زي كود `flower_photos`) عشان كل صورة تطلع `Feature Vector` بنفس الطول بالظبط."
  },
  {
    category: "سكشن 5: استخراج الميزات (Feature Extraction) وتصنيف الصور",
    q: "What does flattening an image mean?",
    options: [
      "Converting the image into grayscale.",
      "Converting the image array into one long one-dimensional vector.",
      "Removing the image background.",
      "Extracting only its edges."
    ],
    correct: 1,
    explanation: "الـ `Flattening` (`img.flatten()` أو `img.reshape(-1)`) معناه فرد مصفوفة الصورة الـ `2D` أو الـ `3D` (مثلا `(128, 128, 3)`) لصف واحد طويل أحادي البعد (`1D vector` طوله `128 * 128 * 3 = 49,152` عنصر) عشان ينفع يدخل كـ input لـ `Classifier` تقليدي."
  },
  {
    category: "سكشن 5: استخراج الميزات (Feature Extraction) وتصنيف الصور",
    q: "What information does a color histogram represent?",
    options: [
      "The exact position of every object in an image.",
      "The number of objects in an image.",
      "The distribution of pixel intensities across color channels.",
      "The geometric shape of the main object."
    ],
    correct: 2,
    explanation: "الـ `Color Histogram` (`cv2.calcHist`) بيوصف توزيع شدة البكسلات عبر قنوات الألوان (في `OpenCV` القنوات بتكون `0=Blue, 1=Green, 2=Red`، ومع `16 bins` لكل قناة بنطلع `48` ميزة؛ وخلي بالك إن `cv2.normalize(hist, hist)` في `OpenCV` بيستخدم تطبيع `cv2.NORM_L2` افتراضيا مش `L1`!). وطبعا الـ `Histogram` ما بيعرفش أماكن الأجسام ولا عددها ولا أشكالها الهندسية."
  },
  {
    category: "سكشن 5: استخراج الميزات (Feature Extraction) وتصنيف الصور",
    q: "What is the main idea behind `HOG` (Histogram of Oriented Gradients)?",
    options: [
      "Describing local edge patterns and gradient directions.",
      "Counting the number of colors in an image.",
      "Measuring the file size of an image.",
      "Identifying the image filename and class."
    ],
    correct: 0,
    explanation: "فكرة `HOG` العبقرية إنه بيوصف شكل ومظهر الأجسام من خلال **توزيع اتجاهات التدرجات والحواف المحلية** (`Local edge patterns and gradient directions`). بيقسم الصورة لخلايا (`Cells` مثلا `8x8` بكسل) ويحسب هيستوجرام زوايا التدرج (`9 bins`) وبعدين يطبعها في بلوكات (`2x2 cells` بـ `L2-Hys`). (مثلا لصورة `128x128` بتطلع `15 x 15 x 36 = 8,100` ميزة)."
  },
  {
    category: "سكشن 5: استخراج الميزات (Feature Extraction) وتصنيف الصور",
    q: "Why might contour-based shape features be unreliable when analyzing real flower photographs?",
    options: [
      "Because photographs cannot contain contours.",
      "Because the largest contour may represent leaves or background edges rather than the flower itself.",
      "Because contours only work with colored images.",
      "Because flowers always have identical shapes."
    ],
    correct: 1,
    explanation: "في صور الزهور الحقيقية (`flower_photos`) الخلفية مليانة ورق شجر وفروع وظلال وتفاصيل متداخلة. فلما تطبق `Canny` وبعدها `cv2.findContours` وتاخد أكبر كونتور (`max(contours)`), وارد جدا يكون أكبر كونتور ده ورقة شجر أو حافة في الخلفية مش الزهرة نفسها! وبالتالي ميزات الشكل (`Area`, `Perimeter`, `Aspect Ratio`, `Extent`, `Solidity`) بتطلع مضللة."
  },
  {
    category: "سكشن 5: استخراج الميزات (Feature Extraction) وتصنيف الصور",
    q: "Two images can have similar color histograms even if the spatial arrangement of their colors is different.",
    options: [
      "صح (True)",
      "غلط (False)"
    ],
    correct: 0,
    explanation: "صح! زي ما شفنا في مثال المربع الأبيض والبكسلات المبعثرة في سكشن 4: الـ `Color Histogram` بيحسب توزيع وعدد البكسلات في كل لون فقط ويتجاهل أماكنها (`Spatial arrangement`) تماما، فصورتين بترتيب مكاني مختلف ممكن يكون ليهم نفس الهيستوجرام."
  },
  {
    category: "سكشن 5: استخراج الميزات (Feature Extraction) وتصنيف الصور",
    q: "`HOG` automatically learns the best features from training data in the same way that a deep learning model does.",
    options: [
      "صح (True)",
      "غلط (False)"
    ],
    correct: 1,
    explanation: "غلط! `HOG` ميزة مصممة يدويا (`Hand-crafted Feature Descriptor`) بخطوات رياضية ثابتة ما بتتغيرش بالتدريب. اللي بيتعلم الفلاتر والميزات أوتوماتيكيا من البيانات هو الـ `Deep Learning` (خاصة الـ `CNNs`)."
  },
  {
    category: "سكشن 5: استخراج الميزات (Feature Extraction) وتصنيف الصور",
    q: "The test set is used to evaluate a model on examples that were held back from training.",
    options: [
      "صح (True)",
      "غلط (False)"
    ],
    correct: 0,
    explanation: "صح 100%! مجموعة الاختبار (`Test Set`) بنحجزها على جنب وما بنورّيهاش للموديل خالص أثناء التدريب عشان نقيس قدرته الحقيقية على التعميم (`Generalization`) قدام صور جديدة أول مرة يشوفها (وبنستخدم فيها مقاييس زي `Accuracy`, `Precision`, `Recall`, `F1-Score`)."
  },
  {
    category: "سكشن 5: استخراج الميزات (Feature Extraction) وتصنيف الصور",
    q: "Image paths and labels are both considered numerical visual features extracted from the image.",
    options: [
      "صح (True)",
      "غلط (False)"
    ],
    correct: 1,
    explanation: "غلط جدا! مسار الصورة (`image_path`) ده مجرد بيانات وصفية (`Metadata`) لمكان الملف على الهارد، واسم الكلاس (`label`) هو الهدف (`Target`) اللي عايزين الموديل يتوقعه — الاتنين مش ميزات بصرية رقمية مستخرجة من البكسلات أبدا! (ولو بالغلط دخلت الـ `label` أو مسار فيه اسم الكلاس ضمن الـ Features بتقع في كارثة الـ `Target Leakage`)."
  }
];
