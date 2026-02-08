const projects = {

1: `
<h2>Lung Cancer Detection</h2>

<p><b>Overview:</b><br>
Built a deep learning system to analyze CT scans
and assist in early lung cancer detection for research.
</p>

<p><b>Technical Work:</b><br>
Used DenseNet201, transfer learning, preprocessing,
data augmentation, and TensorFlow pipelines.
</p>

<p><b>Note:</b><br>
This was a research project. Source code is not public.
</p>
`,

2: `
<h2>Pothole Monitoring</h2>

<p><b>Overview:</b><br>
Created a real-time system to detect road damage
using sensors and maps.
</p>

<p><b>Technical Work:</b><br>
ESP32, IMU sensors, ML classifier,
ThingSpeak integration, Leaflet visualization.
</p>

<p><b>GitHub:</b><br>
<a href="https://github.com/Shreya-812/Pothole-Severity-detection" target="_blank">View Repository</a>
</p>
`,

3: `
<h2>TensorRT Optimization</h2>

<p><b>Overview:</b><br>
Optimized deep learning models
for faster inference in production.
</p>

<p><b>Technical Work:</b><br>
ONNX conversion, FP16 optimization,
TensorRT engine building, performance analysis.
</p>

<p><b>GitHub:</b><br>
<a href="https://github.com/Shreya-812/trt-ai-fixer" target="_blank">View Repository</a>
</p>
`,

4: `
<h2>Plant Disease Detection</h2>

<p><b>Overview:</b><br>
Developed an image-based system
to identify plant diseases for farmers.
</p>

<p><b>Technical Work:</b><br>
CNN models, data augmentation,
transfer learning, robustness testing.
</p>

<p><b>Note:</b><br>
Developed for Krishi Easy startup.
Source code is confidential.
</p>
`

};

function openProject(id){

document.getElementById("popup").style.display="flex";
document.getElementById("popup-content").innerHTML=projects[id];

}

function closeProject(){

document.getElementById("popup").style.display="none";

}
