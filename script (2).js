let selectedTemplate = 'minimalist';
function selectTemplate(template) {
    selectedTemplate = template;
    navigateTo('view-editor');
    updatePreview();
}
function navigateTo(viewId) {
    document.querySelectorAll('[id^="view-"]').forEach(view => {
        view.classList.add('hidden');
    });
    document.getElementById(viewId).classList.remove('hidden');
}
function updateAccentColor() {
    const color = document.getElementById('accentColor').value;
    document.documentElement.style.setProperty('--accent-color', color);
    updatePreview(); 
}
function updateFont() {
    const font = document.getElementById('fontFamily').value;
    document.documentElement.style.setProperty('--font-family', `'${font}', sans-serif`);
    updatePreview(); 
}
function updatePreview() {
    const name = document.getElementById('name').value || 'Your Name';
    const title = document.getElementById('title').value || 'Your Job Title';
    const email = document.getElementById('email').value || 'email@example.com';
    const phone = document.getElementById('phone').value || '(123) 456-7890';
    const location = document.getElementById('location').value || 'City, State';
    const summary = document.getElementById('summary').value || 'Your professional summary will appear here...';
    const experience = document.getElementById('experience').value || 'Your work experience will appear here...';
    const education = document.getElementById('education').value || 'Your education details will appear here...';
    const skills = document.getElementById('skills').value || 'Your skills will appear here...';
    const preview = document.getElementById('resume-preview');
    if (selectedTemplate === 'minimalist') {
        preview.innerHTML = `
            <div class="text-center mb-6 pb-4" style="border-bottom: 3px solid var(--accent-color);">
                <h1 class="text-3xl font-bold mb-1">${name}</h1>
                <p class="text-lg accent-text font-semibold">${title}</p>
            </div>
            <div class="mb-6">
                <h2 class="font-bold text-sm uppercase mb-2 accent-text">Contact</h2>
                <p class="text-sm">${email} | ${phone} | ${location}</p>
            </div>
            <div class="mb-6">
                <h2 class="font-bold text-sm uppercase mb-2 accent-text">Summary</h2>
                <p class="text-sm whitespace-pre-wrap">${summary}</p>
            </div>
            <div class="mb-6">
                <h2 class="font-bold text-sm uppercase mb-2 accent-text">Experience</h2>
                <p class="text-sm whitespace-pre-wrap">${experience}</p>
            </div>
            <div class="mb-6">
                <h2 class="font-bold text-sm uppercase mb-2 accent-text">Education</h2>
                <p class="text-sm whitespace-pre-wrap">${education}</p>
            </div>
            <div class="mb-6">
                <h2 class="font-bold text-sm uppercase mb-2 accent-text">Skills</h2>
                <p class="text-sm whitespace-pre-wrap">${skills}</p>
            </div>
        `;
    } else if (selectedTemplate === 'two-column') {
        preview.innerHTML = `
            <div class="text-center mb-6">
                <h1 class="text-3xl font-bold mb-1">${name}</h1>
                <p class="text-lg accent-text font-semibold">${title}</p>
            </div>
            <div class="grid grid-cols-3 gap-6">
                <div class="col-span-1 pr-4" style="border-right: 2px solid var(--accent-color);">
                    <div class="mb-6">
                        <h2 class="font-bold text-sm uppercase mb-2 accent-text">Contact</h2>
                        <p class="text-xs mb-1">${email}</p>
                        <p class="text-xs mb-1">${phone}</p>
                        <p class="text-xs">${location}</p>
                    </div>
                    <div class="mb-6">
                        <h2 class="font-bold text-sm uppercase mb-2 accent-text">Education</h2>
                        <p class="text-xs whitespace-pre-wrap">${education}</p>
                    </div>
                    <div class="mb-6">
                        <h2 class="font-bold text-sm uppercase mb-2 accent-text">Skills</h2>
                        <p class="text-xs whitespace-pre-wrap">${skills}</p>
                    </div>
                </div>
                <div class="col-span-2">
                    <div class="mb-6">
                        <h2 class="font-bold text-sm uppercase mb-2 accent-text">Summary</h2>
                        <p class="text-sm whitespace-pre-wrap">${summary}</p>
                    </div>
                    <div class="mb-6">
                        <h2 class="font-bold text-sm uppercase mb-2 accent-text">Experience</h2>
                        <p class="text-sm whitespace-pre-wrap">${experience}</p>
                    </div>
                </div>
            </div>
        `;
    } else if (selectedTemplate === 'sidebar') {
        preview.innerHTML = `
            <div class="flex -m-8 min-h-[750px]">
                <div class="w-1/3 accent-color text-white p-6">
                    <div class="mb-6">
                        <h2 class="font-bold text-sm uppercase mb-3">Contact</h2>
                        <p class="text-xs mb-2">${email}</p>
                        <p class="text-xs mb-2">${phone}</p>
                        <p class="text-xs">${location}</p>
                    </div>
                    <div class="mb-6">
                        <h2 class="font-bold text-sm uppercase mb-3">Skills</h2>
                        <p class="text-xs whitespace-pre-wrap">${skills}</p>
                    </div>
                    <div class="mb-6">
                        <h2 class="font-bold text-sm uppercase mb-3">Education</h2>
                        <p class="text-xs whitespace-pre-wrap">${education}</p>
                    </div>
                </div>
                <div class="w-2/3 p-6 bg-white">
                    <div class="mb-6">
                        <h1 class="text-2xl font-bold mb-1">${name}</h1>
                        <p class="text-lg accent-text font-semibold mb-3">${title}</p>
                    </div>
                    <div class="mb-6">
                        <h2 class="font-bold text-sm uppercase mb-2 accent-text">Summary</h2>
                        <p class="text-sm whitespace-pre-wrap">${summary}</p>
                    </div>
                    <div class="mb-6">
                        <h2 class="font-bold text-sm uppercase mb-2 accent-text">Experience</h2>
                        <p class="text-sm whitespace-pre-wrap">${experience}</p>
                    </div>
                </div>
            </div>
        `;
    }
}
function downloadResume() {
    const element = document.getElementById('resume-preview');
    const opt = {
        margin: 0.5,
        filename: 'my-resume.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
}
window.addEventListener('load', () => {
    updateAccentColor();
    updateFont();
    updatePreview();
});