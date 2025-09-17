// Store current item data for modal
let currentItemData = null;

// Environmental impact database
const environmentalData = {
    'plastic bottle': {
        name: 'Plastic Bottle',
        impactScore: 'harmful',
        carbonFootprint: '82g CO₂ per unit',
        recyclability: 'Widely recyclable (PET #1)',
        sustainabilityTip: 'Reusing this 10x reduces its footprint drastically. Consider switching to a reusable water bottle!',
        manufacturingProcess: {
            steps: [
                'Oil extraction and refining',
                'Naphtha cracking to produce ethylene',
                'Polymerization to create PET resin',
                'Injection molding or blow molding',
                'Cooling and quality control',
                'Packaging and distribution'
            ],
            environmentalImpact: [
                'Uses 17 million barrels of oil annually in the US alone',
                'Releases toxic chemicals during production',
                'Requires 2-3 liters of water per bottle produced',
                'Creates microplastics that persist for 450+ years',
                'Contributes to ocean plastic pollution'
            ],
            whyHarmful: 'Plastic bottles are made from petroleum, a non-renewable resource. The manufacturing process releases greenhouse gases and toxic chemicals. Most bottles end up in landfills or oceans, taking centuries to decompose and releasing microplastics into the environment.'
        }
    },
    'aluminum can': {
        name: 'Aluminum Can',
        impactScore: 'moderate',
        carbonFootprint: '170g CO₂ per unit',
        recyclability: 'Highly recyclable (infinite times)',
        sustainabilityTip: 'Aluminum can be recycled infinitely without quality loss. Always recycle!',
        manufacturingProcess: {
            steps: [
                'Bauxite mining and extraction',
                'Bayer process to extract alumina',
                'Hall-Héroult process to produce aluminum',
                'Rolling and forming into sheets',
                'Drawing and ironing to create can shape',
                'Coating and printing',
                'Filling and sealing'
            ],
            environmentalImpact: [
                'Mining destroys ecosystems and habitats',
                'Energy-intensive smelting process',
                'Releases perfluorocarbons (PFCs)',
                'High water usage in production',
                'Transportation emissions from mining sites'
            ],
            whyHarmful: 'Aluminum production is extremely energy-intensive, requiring massive amounts of electricity. The mining process destroys forests and ecosystems. However, aluminum is infinitely recyclable, making it more sustainable than many alternatives when properly recycled.'
        }
    },
    'paper cup': {
        name: 'Paper Cup',
        impactScore: 'moderate',
        carbonFootprint: '11g CO₂ per unit',
        recyclability: 'Limited recyclability (plastic lining)',
        sustainabilityTip: 'Most paper cups have plastic lining. Bring your own reusable cup!',
        manufacturingProcess: {
            steps: [
                'Tree harvesting and pulp production',
                'Bleaching and chemical treatment',
                'Paper sheet formation',
                'Plastic lining application (PE coating)',
                'Cup forming and shaping',
                'Quality control and packaging'
            ],
            environmentalImpact: [
                'Deforestation for wood pulp',
                'Chemical bleaching releases toxins',
                'Plastic lining prevents recycling',
                'Single-use creates massive waste',
                'Energy-intensive manufacturing'
            ],
            whyHarmful: 'Paper cups seem eco-friendly but contain plastic lining that prevents recycling. The manufacturing process involves deforestation, chemical bleaching, and creates single-use waste. Most end up in landfills where the plastic lining takes decades to break down.'
        }
    },
    'glass bottle': {
        name: 'Glass Bottle',
        impactScore: 'eco-friendly',
        carbonFootprint: '200g CO₂ per unit',
        recyclability: 'Fully recyclable (infinite times)',
        sustainabilityTip: 'Glass is 100% recyclable and doesn\'t degrade. Perfect for reuse!',
        manufacturingProcess: {
            steps: [
                'Sand, soda ash, and limestone mining',
                'Raw material mixing and preparation',
                'Melting in furnaces at 1500°C+',
                'Glass forming (blowing or pressing)',
                'Annealing and cooling process',
                'Quality control and packaging'
            ],
            environmentalImpact: [
                'High energy consumption for melting',
                'Sand mining affects coastal ecosystems',
                'Heavy transportation of raw materials',
                'Furnace emissions during production',
                'Energy-intensive manufacturing process'
            ],
            whyHarmful: 'Glass production requires extremely high temperatures and significant energy. However, glass is infinitely recyclable without quality loss, making it one of the most sustainable packaging materials when properly recycled.'
        }
    },
    'cardboard box': {
        name: 'Cardboard Box',
        impactScore: 'eco-friendly',
        carbonFootprint: '5g CO₂ per unit',
        recyclability: 'Highly recyclable',
        sustainabilityTip: 'Cardboard is easily recyclable. Flatten before recycling to save space!'
    },
    'plastic bag': {
        name: 'Plastic Bag',
        impactScore: 'harmful',
        carbonFootprint: '33g CO₂ per unit',
        recyclability: 'Limited recyclability',
        sustainabilityTip: 'Plastic bags take 500+ years to decompose. Use reusable bags instead!',
        manufacturingProcess: {
            steps: [
                'Crude oil extraction and refining',
                'Ethylene production from naphtha',
                'Polymerization to create polyethylene',
                'Extrusion and film blowing',
                'Bag cutting and sealing',
                'Packaging and distribution'
            ],
            environmentalImpact: [
                'Made from non-renewable petroleum',
                'Single-use creates massive waste',
                'Takes 500+ years to decompose',
                'Contributes to ocean pollution',
                'Releases toxins when incinerated'
            ],
            whyHarmful: 'Plastic bags are made from petroleum and designed for single use. They take centuries to decompose, often end up in oceans harming marine life, and release toxic chemicals when burned. Their lightweight nature makes them easily windblown, spreading pollution widely.'
        }
    },
    'metal can': {
        name: 'Metal Can',
        impactScore: 'moderate',
        carbonFootprint: '150g CO₂ per unit',
        recyclability: 'Highly recyclable',
        sustainabilityTip: 'Metal cans are 100% recyclable. Rinse before recycling!'
    },
    'styrofoam': {
        name: 'Styrofoam',
        impactScore: 'harmful',
        carbonFootprint: '25g CO₂ per unit',
        recyclability: 'Not widely recyclable',
        sustainabilityTip: 'Styrofoam is not biodegradable. Avoid when possible and look for alternatives!'
    },
    'newspaper': {
        name: 'Newspaper',
        impactScore: 'eco-friendly',
        carbonFootprint: '2g CO₂ per unit',
        recyclability: 'Highly recyclable',
        sustainabilityTip: 'Newspaper is easily recyclable. Consider digital alternatives!'
    },
    'battery': {
        name: 'Battery',
        impactScore: 'harmful',
        carbonFootprint: '50g CO₂ per unit',
        recyclability: 'Special recycling required',
        sustainabilityTip: 'Batteries contain toxic materials. Always recycle at designated centers!'
    }
};

// DOM elements
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const uploadBtn = document.getElementById('uploadBtn');
const loadingSection = document.getElementById('loadingSection');
const resultsSection = document.getElementById('resultsSection');
const analyzeAnotherBtn = document.getElementById('analyzeAnotherBtn');

// Result elements
const itemName = document.getElementById('itemName');
const confidence = document.getElementById('confidence');
const impactScore = document.getElementById('impactScore');
const carbonFootprint = document.getElementById('carbonFootprint');
const recyclability = document.getElementById('recyclability');
const sustainabilityTip = document.getElementById('sustainabilityTip');

// Modal elements
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const learnMoreBtn = document.getElementById('learnMoreBtn');
const modalTitle = document.getElementById('modalTitle');
const manufacturingSteps = document.getElementById('manufacturingSteps');
const environmentalImpact = document.getElementById('environmentalImpact');
const whyHarmful = document.getElementById('whyHarmful');

// Settings modal elements
const settingsModal = document.getElementById('settingsModal');
const settingsBtn = document.getElementById('settingsBtn');
const settingsClose = document.getElementById('settingsClose');
const apiKeyInput = document.getElementById('apiKeyInput');
const saveApiKey = document.getElementById('saveApiKey');

// Event listeners
uploadBtn.addEventListener('click', () => fileInput.click());
fileInput.addEventListener('change', handleFileSelect);
uploadArea.addEventListener('click', () => fileInput.click());
uploadArea.addEventListener('dragover', handleDragOver);
uploadArea.addEventListener('dragleave', handleDragLeave);
uploadArea.addEventListener('drop', handleDrop);
analyzeAnotherBtn.addEventListener('click', resetApp);
learnMoreBtn.addEventListener('click', showManufacturingModal);
modalClose.addEventListener('click', hideManufacturingModal);
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        hideManufacturingModal();
    }
});

// Settings modal event listeners
settingsBtn.addEventListener('click', showSettingsModal);
settingsClose.addEventListener('click', hideSettingsModal);
saveApiKey.addEventListener('click', saveApiKeyHandler);
settingsModal.addEventListener('click', (e) => {
    if (e.target === settingsModal) {
        hideSettingsModal();
    }
});

// Load saved API key on page load
window.addEventListener('load', () => {
    const savedApiKey = localStorage.getItem('google_vision_api_key');
    if (savedApiKey) {
        apiKeyInput.value = savedApiKey;
    }
});

// Drag and drop handlers
function handleDragOver(e) {
    e.preventDefault();
    uploadArea.classList.add('dragover');
}

function handleDragLeave(e) {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
}

function handleDrop(e) {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleFile(files[0]);
    }
}

// File selection handler
function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        handleFile(file);
    }
}

// Main file handling function
function handleFile(file) {
    if (!file.type.startsWith('image/')) {
        alert('Please select an image file.');
        return;
    }

    showLoading();
    
    // Simulate API call delay
    setTimeout(() => {
        analyzeImage(file);
    }, 2000);
}

// Show loading state
function showLoading() {
    uploadArea.style.display = 'none';
    loadingSection.style.display = 'block';
    resultsSection.style.display = 'none';
}

// Analyze image using Google Cloud Vision API
async function analyzeImage(file) {
    try {
        // Convert file to base64
        const base64 = await fileToBase64(file);
        
        // Try to use real Vision API first
        const apiKey = getAPIKey();
        if (apiKey) {
            const detectedObjects = await analyzeImageWithVisionAPI(file, apiKey);
            if (detectedObjects) {
                displayResults(detectedObjects);
                return;
            }
        }
        
        // Fallback to simulation if API fails or no key
        console.log('Using fallback detection...');
        const detectedObjects = simulateObjectDetection();
        displayResults(detectedObjects);
        
    } catch (error) {
        console.error('Error analyzing image:', error);
        // Show error but still try fallback
        const detectedObjects = simulateObjectDetection();
        displayResults(detectedObjects);
    }
}

// Simulate object detection (replace with actual Google Cloud Vision API)
function simulateObjectDetection() {
    const objects = Object.keys(environmentalData);
    const randomObject = objects[Math.floor(Math.random() * objects.length)];
    
    // Add some randomness to make it feel more realistic
    const confidence = Math.random() * 0.3 + 0.7; // 70-100% confidence
    
    return {
        ...environmentalData[randomObject],
        confidence: Math.round(confidence * 100) + '%'
    };
}

// Display results
function displayResults(data) {
    currentItemData = data; // Store for modal use
    itemName.textContent = data.name;
    confidence.textContent = `Confidence: ${data.confidence || '85%'}`;
    carbonFootprint.textContent = data.carbonFootprint;
    recyclability.textContent = data.recyclability;
    sustainabilityTip.textContent = data.sustainabilityTip;
    
    // Update impact score styling
    impactScore.className = 'impact-score ' + data.impactScore;
    impactScore.querySelector('.score-text').textContent = 
        data.impactScore === 'eco-friendly' ? 'Eco-Friendly' :
        data.impactScore === 'moderate' ? 'Moderate Impact' : 
        data.impactScore === 'harmful' ? 'Harmful' : 'Unknown Impact';
    
    // Update score icon
    const scoreIcon = impactScore.querySelector('.score-icon');
    scoreIcon.textContent = 
        data.impactScore === 'eco-friendly' ? '✅' :
        data.impactScore === 'moderate' ? '⚠️' : 
        data.impactScore === 'harmful' ? '❌' : '❓';
    
    // Add detection source indicator
    if (data.detectedFrom) {
        const confidenceElement = document.getElementById('confidence');
        const sourceIndicator = data.detectedFrom === 'database' ? 
            ' (from database)' : ' (AI detected)';
        confidenceElement.textContent = `Confidence: ${data.confidence || '85%'}${sourceIndicator}`;
    }
    
    // Show results
    loadingSection.style.display = 'none';
    resultsSection.style.display = 'block';
}

// Reset app to initial state
function resetApp() {
    uploadArea.style.display = 'block';
    loadingSection.style.display = 'none';
    resultsSection.style.display = 'none';
    fileInput.value = '';
    currentItemData = null;
}

// Show manufacturing process modal
function showManufacturingModal() {
    if (!currentItemData) {
        alert('No item data available.');
        return;
    }
    
    if (!currentItemData.manufacturingProcess) {
        // Show a generic message for items without detailed manufacturing data
        modalTitle.textContent = `${currentItemData.name} - Environmental Impact`;
        
        // Create generic manufacturing information based on category
        const category = currentItemData.category || 'General Object';
        const genericInfo = getGenericManufacturingInfo(category, currentItemData.impactScore);
        
        manufacturingSteps.innerHTML = '';
        genericInfo.steps.forEach(step => {
            const li = document.createElement('li');
            li.textContent = step;
            manufacturingSteps.appendChild(li);
        });
        
        environmentalImpact.innerHTML = '';
        genericInfo.impacts.forEach(impact => {
            const li = document.createElement('li');
            li.textContent = impact;
            environmentalImpact.appendChild(li);
        });
        
        whyHarmful.textContent = genericInfo.explanation;
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        return;
    }
    
    const process = currentItemData.manufacturingProcess;
    
    // Update modal title
    modalTitle.textContent = `${currentItemData.name} - Manufacturing Process`;
    
    // Populate manufacturing steps
    manufacturingSteps.innerHTML = '';
    process.steps.forEach(step => {
        const li = document.createElement('li');
        li.textContent = step;
        manufacturingSteps.appendChild(li);
    });
    
    // Populate environmental impact
    environmentalImpact.innerHTML = '';
    process.environmentalImpact.forEach(impact => {
        const li = document.createElement('li');
        li.textContent = impact;
        environmentalImpact.appendChild(li);
    });
    
    // Populate explanation
    whyHarmful.textContent = process.whyHarmful;
    
    // Show modal
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

// Hide manufacturing process modal
function hideManufacturingModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = 'auto'; // Restore scrolling
}

// Show settings modal
function showSettingsModal() {
    settingsModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Hide settings modal
function hideSettingsModal() {
    settingsModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Save API key handler
function saveApiKeyHandler() {
    const apiKey = apiKeyInput.value.trim();
    if (apiKey) {
        localStorage.setItem('google_vision_api_key', apiKey);
        alert('API key saved successfully! You can now detect any object.');
        hideSettingsModal();
    } else {
        alert('Please enter a valid API key.');
    }
}

// Google Cloud Vision API integration
async function analyzeImageWithVisionAPI(file, apiKey) {
    const VISION_API_URL = 'https://vision.googleapis.com/v1/images:annotate';
    
    // Convert file to base64
    const base64 = await fileToBase64(file);
    
    const requestBody = {
        requests: [{
            image: {
                content: base64.split(',')[1] // Remove data:image/...;base64, prefix
            },
            features: [{
                type: 'LABEL_DETECTION',
                maxResults: 10
            }, {
                type: 'OBJECT_LOCALIZATION',
                maxResults: 10
            }]
        }]
    };
    
    try {
        const response = await fetch(`${VISION_API_URL}?key=${apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestBody)
        });
        
        if (!response.ok) {
            throw new Error(`Vision API error: ${response.status} ${response.statusText}`);
        }
        
        const data = await response.json();
        return processVisionResponse(data);
    } catch (error) {
        console.error('Error calling Vision API:', error);
        return null;
    }
}

function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = error => reject(error);
    });
}

function processVisionResponse(response) {
    if (response.responses && response.responses[0]) {
        const responseData = response.responses[0];
        const labels = responseData.labelAnnotations || [];
        const objects = responseData.localizedObjectAnnotations || [];
        
        // Try to find a match in our database first
        const matchedObject = findMatchingObject(labels, objects);
        if (matchedObject) {
            return {
                ...environmentalData[matchedObject],
                confidence: '85%',
                detectedFrom: 'database'
            };
        }
        
        // If no match, create generic environmental data for detected objects
        return createGenericEnvironmentalData(labels, objects);
    }
    return null;
}

function findMatchingObject(labels, objects) {
    // Check both labels and objects for matches
    const allDetections = [
        ...labels.map(l => l.description.toLowerCase()),
        ...objects.map(o => o.name.toLowerCase())
    ];
    
    for (const detection of allDetections) {
        for (const objectKey of Object.keys(environmentalData)) {
            if (detection.includes(objectKey) || objectKey.includes(detection)) {
                return objectKey;
            }
        }
    }
    return null;
}

function createGenericEnvironmentalData(labels, objects) {
    // Get the most confident detection
    const allDetections = [
        ...labels.map(l => ({ name: l.description, confidence: l.score })),
        ...objects.map(o => ({ name: o.name, confidence: o.score }))
    ];
    
    // Sort by confidence and get the top detection
    allDetections.sort((a, b) => b.confidence - a.confidence);
    const topDetection = allDetections[0];
    
    if (!topDetection) {
        return {
            name: 'Unknown Object',
            impactScore: 'unknown',
            carbonFootprint: 'Unknown',
            recyclability: 'Unknown',
            sustainabilityTip: 'Unable to determine environmental impact for this object.',
            confidence: 'Unknown',
            detectedFrom: 'generic'
        };
    }
    
    // Create generic environmental data based on object type
    const objectName = topDetection.name;
    const confidence = Math.round(topDetection.confidence * 100) + '%';
    
    // Categorize the object type for generic assessment
    const category = categorizeObject(objectName);
    
    return {
        name: objectName,
        impactScore: category.impactScore,
        carbonFootprint: category.carbonFootprint,
        recyclability: category.recyclability,
        sustainabilityTip: category.sustainabilityTip,
        confidence: confidence,
        detectedFrom: 'generic',
        category: category.name
    };
}

function categorizeObject(objectName) {
    const name = objectName.toLowerCase();
    
    // Plastic items
    if (name.includes('plastic') || name.includes('bottle') || name.includes('container') || name.includes('bag')) {
        return {
            name: 'Plastic Item',
            impactScore: 'harmful',
            carbonFootprint: 'Variable - depends on type and size',
            recyclability: 'Check local recycling guidelines',
            sustainabilityTip: 'Plastic items often have significant environmental impact. Consider reusable alternatives when possible.'
        };
    }
    
    // Metal items
    if (name.includes('metal') || name.includes('can') || name.includes('aluminum') || name.includes('steel')) {
        return {
            name: 'Metal Item',
            impactScore: 'moderate',
            carbonFootprint: 'Variable - depends on metal type',
            recyclability: 'Most metals are highly recyclable',
            sustainabilityTip: 'Metal items are generally recyclable. Check local recycling guidelines for proper disposal.'
        };
    }
    
    // Paper items
    if (name.includes('paper') || name.includes('cardboard') || name.includes('newspaper') || name.includes('book')) {
        return {
            name: 'Paper Item',
            impactScore: 'eco-friendly',
            carbonFootprint: 'Low - paper has relatively low carbon footprint',
            recyclability: 'Highly recyclable',
            sustainabilityTip: 'Paper items are generally eco-friendly and easily recyclable. Recycle when possible.'
        };
    }
    
    // Glass items
    if (name.includes('glass') || name.includes('bottle') || name.includes('jar')) {
        return {
            name: 'Glass Item',
            impactScore: 'eco-friendly',
            carbonFootprint: 'Moderate - high energy for production',
            recyclability: 'Fully recyclable (infinite times)',
            sustainabilityTip: 'Glass is infinitely recyclable without quality loss. Always recycle glass items.'
        };
    }
    
    // Electronic items
    if (name.includes('phone') || name.includes('computer') || name.includes('electronic') || name.includes('device') || name.includes('battery')) {
        return {
            name: 'Electronic Item',
            impactScore: 'harmful',
            carbonFootprint: 'High - complex manufacturing process',
            recyclability: 'Special recycling required',
            sustainabilityTip: 'Electronic items contain valuable materials but also toxic substances. Recycle at designated e-waste centers.'
        };
    }
    
    // Food items
    if (name.includes('food') || name.includes('fruit') || name.includes('vegetable') || name.includes('apple') || name.includes('banana')) {
        return {
            name: 'Food Item',
            impactScore: 'eco-friendly',
            carbonFootprint: 'Low - natural decomposition',
            recyclability: 'Compostable',
            sustainabilityTip: 'Food items are generally eco-friendly. Consider composting organic waste.'
        };
    }
    
    // Textile items
    if (name.includes('clothing') || name.includes('fabric') || name.includes('textile') || name.includes('shirt') || name.includes('dress')) {
        return {
            name: 'Textile Item',
            impactScore: 'moderate',
            carbonFootprint: 'Variable - depends on material',
            recyclability: 'Check local textile recycling programs',
            sustainabilityTip: 'Textile production can be resource-intensive. Consider donating or recycling clothing.'
        };
    }
    
    // Default category
    return {
        name: 'General Object',
        impactScore: 'unknown',
        carbonFootprint: 'Unknown - requires specific analysis',
        recyclability: 'Check local recycling guidelines',
        sustainabilityTip: 'Environmental impact varies by material and manufacturing process. Consider the object\'s lifecycle and disposal options.'
    };
}

// Get API key from environment or prompt user
function getAPIKey() {
    // Check if API key is stored in localStorage
    let apiKey = localStorage.getItem('google_vision_api_key');
    
    if (!apiKey) {
        // Prompt user for API key
        apiKey = prompt('Enter your Google Cloud Vision API key (or press Cancel to use fallback detection):');
        if (apiKey) {
            localStorage.setItem('google_vision_api_key', apiKey);
        }
    }
    
    return apiKey;
}

// Get generic manufacturing information for unknown objects
function getGenericManufacturingInfo(category, impactScore) {
    const categoryLower = category.toLowerCase();
    
    if (categoryLower.includes('plastic')) {
        return {
            steps: [
                'Raw material extraction (petroleum)',
                'Chemical processing and polymerization',
                'Molding or forming process',
                'Quality control and testing',
                'Packaging and distribution'
            ],
            impacts: [
                'Uses non-renewable petroleum resources',
                'Releases greenhouse gases during production',
                'Creates long-lasting waste',
                'Potential for microplastic pollution',
                'Energy-intensive manufacturing process'
            ],
            explanation: 'Plastic items are made from petroleum, a non-renewable resource. The manufacturing process is energy-intensive and creates products that can persist in the environment for hundreds of years, potentially breaking down into microplastics.'
        };
    }
    
    if (categoryLower.includes('metal')) {
        return {
            steps: [
                'Ore mining and extraction',
                'Smelting and refining process',
                'Forming and shaping',
                'Surface treatment and coating',
                'Quality control and packaging'
            ],
            impacts: [
                'Mining can damage ecosystems',
                'High energy consumption for smelting',
                'Potential for water and air pollution',
                'Transportation emissions from mining sites',
                'Good recyclability reduces long-term impact'
            ],
            explanation: 'Metal production requires significant energy and can have environmental impacts from mining. However, metals are highly recyclable, which can significantly reduce their long-term environmental footprint when properly recycled.'
        };
    }
    
    if (categoryLower.includes('paper')) {
        return {
            steps: [
                'Wood harvesting or recycled material collection',
                'Pulping process',
                'Bleaching and chemical treatment',
                'Sheet formation and drying',
                'Cutting and packaging'
            ],
            impacts: [
                'Deforestation for virgin materials',
                'Chemical bleaching can release toxins',
                'Water usage in production',
                'Relatively low carbon footprint',
                'High recyclability potential'
            ],
            explanation: 'Paper production can involve deforestation and chemical processes, but paper has a relatively low carbon footprint and is highly recyclable. Using recycled content significantly reduces environmental impact.'
        };
    }
    
    if (categoryLower.includes('glass')) {
        return {
            steps: [
                'Raw material mining (sand, soda ash, limestone)',
                'Material mixing and preparation',
                'High-temperature melting (1500°C+)',
                'Forming and shaping process',
                'Annealing and cooling'
            ],
            impacts: [
                'High energy consumption for melting',
                'Sand mining affects coastal ecosystems',
                'Heavy transportation of raw materials',
                'Infinite recyclability without quality loss',
                'Durable and long-lasting product'
            ],
            explanation: 'Glass production requires extremely high temperatures and significant energy. However, glass is infinitely recyclable without quality loss, making it one of the most sustainable packaging materials when properly recycled.'
        };
    }
    
    if (categoryLower.includes('electronic')) {
        return {
            steps: [
                'Rare earth metal mining',
                'Component manufacturing',
                'Assembly and testing',
                'Packaging and distribution',
                'End-of-life processing'
            ],
            impacts: [
                'Mining of rare earth metals',
                'Complex supply chain emissions',
                'Toxic materials in components',
                'High energy consumption',
                'E-waste disposal challenges'
            ],
            explanation: 'Electronic devices contain valuable but often toxic materials. Their complex manufacturing process involves significant energy and resource consumption, and proper disposal is crucial to prevent environmental contamination.'
        };
    }
    
    if (categoryLower.includes('textile')) {
        return {
            steps: [
                'Fiber production (natural or synthetic)',
                'Yarn spinning and preparation',
                'Fabric weaving or knitting',
                'Dyeing and finishing',
                'Cutting and sewing'
            ],
            impacts: [
                'Water usage in production',
                'Chemical dyes and treatments',
                'Energy consumption',
                'Microfiber pollution potential',
                'Variable recyclability'
            ],
            explanation: 'Textile production can be resource-intensive, particularly for synthetic fibers. Water usage, chemical treatments, and microfiber pollution are key concerns, though natural fibers generally have lower environmental impact.'
        };
    }
    
    // Default generic information
    return {
        steps: [
            'Raw material extraction',
            'Processing and manufacturing',
            'Quality control',
            'Packaging and distribution',
            'End-of-life considerations'
        ],
        impacts: [
            'Resource extraction impacts',
            'Manufacturing energy consumption',
            'Transportation emissions',
            'Waste generation potential',
            'Recyclability varies by material'
        ],
        explanation: `This ${category.toLowerCase()} item's environmental impact depends on its specific materials and manufacturing process. Consider the object's lifecycle, from raw material extraction to disposal, when assessing its environmental footprint.`
    };
}
