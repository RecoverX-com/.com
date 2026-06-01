// =============================================
// THEME MANAGEMENT — runs before DOMContentLoaded
// so the page never flashes dark/light
// =============================================
(function () {
    // Default is always light; only honour a saved preference
    const saved = localStorage.getItem('recoverx-theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
})();

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('recoverx-theme', theme);

    const btn   = document.getElementById('theme-toggle-btn');
    const icon  = btn ? btn.querySelector('.toggle-icon')  : null;
    const label = btn ? btn.querySelector('.toggle-label') : null;

    if (theme === 'dark') {
        if (icon)  icon.textContent  = '☀️';
        if (label) label.textContent = 'Light Mode';
    } else {
        if (icon)  icon.textContent  = '🌙';
        if (label) label.textContent = 'Dark Mode';
    }
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark');
}

// =============================================
// FORM STEP MANAGEMENT
// =============================================
let currentStep  = 1;
const totalSteps = 5;
const formData   = {};
let uploadedFiles = [];

const formSteps = document.querySelectorAll('.form-step');

// OPTION BOX ACTIVE STATE
function initializeOptionBoxes() {
    const activeStepEl = document.querySelector('.form-step.active');
    if (!activeStepEl) return;

    const options = activeStepEl.querySelectorAll('.option-box');
    options.forEach(option => {
        option.addEventListener('click', () => {
            options.forEach(box => box.classList.remove('active'));
            option.classList.add('active');
        });
    });
}

// NAVIGATE TO NEXT STEP
function goToNextStep(stepNumber) {
    const activeStep = document.getElementById(`step-${stepNumber}`);

    if (stepNumber <= 3) {
        const selectedOption = activeStep.querySelector('.option-box.active');
        if (!selectedOption) {
            alert('Please select an option before proceeding.');
            return;
        }
        formData[`step${stepNumber}`] = selectedOption.getAttribute('data-value');
    }

    if (stepNumber === 4) {
        const description = document.getElementById('case-description').value.trim();
        if (!description) {
            document.getElementById('case-description').classList.add('error');
            alert('Please describe what happened before proceeding.');
            return;
        }
        formData.caseDescription = description;
        formData.uploadedFiles   = uploadedFiles;
    }

    activeStep.classList.add('exit');
    setTimeout(() => {
        activeStep.classList.remove('active', 'exit');
        currentStep = stepNumber + 1;
        const nextStep = document.getElementById(`step-${currentStep}`);
        if (nextStep) {
            nextStep.classList.add('active');
            if (currentStep === 5) {
                const progressFill = nextStep.querySelector('.progress-fill');
                if (progressFill) progressFill.classList.add('complete');
            }
            initializeOptionBoxes();
            scrollToForm();
        }
    }, 400);
}

// NAVIGATE TO PREVIOUS STEP
function goToPreviousStep(stepNumber) {
    const activeStep = document.getElementById(`step-${stepNumber}`);
    activeStep.classList.add('exit');
    setTimeout(() => {
        activeStep.classList.remove('active', 'exit');
        currentStep = stepNumber - 1;
        const prevStep = document.getElementById(`step-${currentStep}`);
        if (prevStep) {
            prevStep.classList.add('active');
            initializeOptionBoxes();
            scrollToForm();
        }
    }, 400);
}

// SCROLL TO FORM SECTION
function scrollToForm() {
    const formSection  = document.querySelector('.form-section');
    const header       = document.querySelector('.header');
    const headerHeight = header ? header.offsetHeight : 0;
    window.scrollTo({
        top:      formSection.offsetTop - headerHeight - 20,
        behavior: 'smooth'
    });
}

// FILE UPLOAD HANDLING
function initializeFileUpload() {
    const fileUploadArea = document.getElementById('file-upload-area');
    const fileInput      = document.getElementById('file-input');
    const fileList       = document.getElementById('file-list');
    if (!fileUploadArea || !fileInput) return;

    fileUploadArea.addEventListener('click',    () => fileInput.click());
    fileInput.addEventListener('change',        e  => handleFiles(e.target.files, fileList));
    fileUploadArea.addEventListener('dragover', e  => { e.preventDefault(); fileUploadArea.classList.add('dragover'); });
    fileUploadArea.addEventListener('dragleave',    () => fileUploadArea.classList.remove('dragover'));
    fileUploadArea.addEventListener('drop',     e  => {
        e.preventDefault();
        fileUploadArea.classList.remove('dragover');
        handleFiles(e.dataTransfer.files, fileList);
    });
}

function handleFiles(files, fileListContainer) {
    const maxFileSize    = 10 * 1024 * 1024;
    const allowedFormats = ['jpg', 'jpeg', 'png', 'pdf', 'doc', 'docx', 'xls', 'xlsx', 'txt'];

    for (let file of files) {
        const ext = file.name.split('.').pop().toLowerCase();
        if (file.size > maxFileSize) { alert(`File "${file.name}" exceeds 10MB limit.`); continue; }
        if (!allowedFormats.includes(ext)) { alert(`File format ".${ext}" is not allowed.`); continue; }
        uploadedFiles.push(file);
        addFileToList(file, fileListContainer);
    }
}

function addFileToList(file, fileListContainer) {
    const fileItem = document.createElement('div');
    fileItem.className = 'file-item';
    fileItem.innerHTML = `
        <span class="file-item-name">${file.name}</span>
        <button type="button" class="file-item-remove" aria-label="Remove file">×</button>
    `;
    fileItem.querySelector('.file-item-remove').addEventListener('click', e => {
        e.preventDefault();
        uploadedFiles = uploadedFiles.filter(f => f.name !== file.name);
        fileItem.remove();
    });
    fileListContainer.appendChild(fileItem);
}

// PASSWORD TOGGLE
function setupPasswordToggle() {
    [{ id: 'togglePassword', inputId: 'password' },
     { id: 'toggleConfirmPassword', inputId: 'confirm-password' }].forEach(t => {
        const icon  = document.getElementById(t.id);
        const input = document.getElementById(t.inputId);
        if (icon && input) {
            icon.addEventListener('click', () => {
                const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
                input.setAttribute('type', type);
                icon.classList.toggle('fa-eye');
                icon.classList.toggle('fa-eye-slash');
            });
        }
    });
}

// MODAL FUNCTIONS
window.openModal = function (modalId) {
    const modal = document.getElementById(modalId);
    if (modal) { modal.style.display = 'flex'; document.body.style.overflow = 'hidden'; }
};

window.closeModal = function (modalId) {
    const modal = document.getElementById(modalId);
    if (modal) { modal.style.display = 'none'; document.body.style.overflow = 'auto'; }
};

// STEP 5: COUNTRY & PHONE LOGIC
function initializeStep5Logic() {
    const countrySelect = document.getElementById('country');
    const phoneInput    = document.getElementById('phone');
    if (countrySelect && phoneInput) {
        countrySelect.addEventListener('change', function () {
            const code = this.options[this.selectedIndex].getAttribute('data-code');
            if (code) { phoneInput.value = code + ' '; phoneInput.focus(); }
        });
    }
}

// STEP 5: VALIDATION
function validateStep5() {
    let isValid = true;
    const fields = [
        { id: 'full-name',        errorId: 'error-full-name',        validate: v => v.length > 0 },
        { id: 'email',            errorId: 'error-email',            validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
        { id: 'country',          errorId: 'error-country',          validate: v => v !== '' },
        { id: 'phone',            errorId: 'error-phone',            validate: v => v.trim().length > 4 },
        { id: 'password',         errorId: 'error-password',         validate: v => v.length >= 6 },
        { id: 'confirm-password', errorId: 'error-confirm-password', validate: v => v === document.getElementById('password').value && v !== '' }
    ];

    fields.forEach(f => {
        const input = document.getElementById(f.id);
        const error = document.getElementById(f.errorId);
        if (!f.validate(input.value)) {
            input.classList.add('error');
            error.classList.add('visible');
            isValid = false;
        } else {
            input.classList.remove('error');
            error.classList.remove('visible');
        }
    });
    return isValid;
}

// DASHBOARD HELPERS
function generateCaseId() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result  = 'REC-';
    for (let i = 0; i < 8; i++) result += chars.charAt(Math.floor(Math.random() * chars.length));
    return result;
}

function getFormattedDate() {
    return new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

const exchangeRates = {
    'US': { currency: 'USD', symbol: '$',    rate: 1      },
    'GB': { currency: 'GBP', symbol: '£',    rate: 0.79   },
    'CA': { currency: 'CAD', symbol: 'C$',   rate: 1.36   },
    'TR': { currency: 'TRY', symbol: '₺',    rate: 32.25  },
    'DE': { currency: 'EUR', symbol: '€',    rate: 0.92   },
    'FR': { currency: 'EUR', symbol: '€',    rate: 0.92   },
    'IT': { currency: 'EUR', symbol: '€',    rate: 0.92   },
    'ES': { currency: 'EUR', symbol: '€',    rate: 0.92   },
    'NL': { currency: 'EUR', symbol: '€',    rate: 0.92   },
    'BE': { currency: 'EUR', symbol: '€',    rate: 0.92   },
    'AT': { currency: 'EUR', symbol: '€',    rate: 0.92   },
    'PT': { currency: 'EUR', symbol: '€',    rate: 0.92   },
    'GR': { currency: 'EUR', symbol: '€',    rate: 0.92   },
    'FI': { currency: 'EUR', symbol: '€',    rate: 0.92   },
    'IE': { currency: 'EUR', symbol: '€',    rate: 0.92   },
    'AU': { currency: 'AUD', symbol: 'A$',   rate: 1.51   },
    'NZ': { currency: 'NZD', symbol: 'NZ$',  rate: 1.64   },
    'SG': { currency: 'SGD', symbol: 'S$',   rate: 1.35   },
    'JP': { currency: 'JPY', symbol: '¥',    rate: 156.5  },
    'KR': { currency: 'KRW', symbol: '₩',    rate: 1365   },
    'CH': { currency: 'CHF', symbol: 'CHF',  rate: 0.91   },
    'SE': { currency: 'SEK', symbol: 'kr',   rate: 10.75  },
    'NO': { currency: 'NOK', symbol: 'kr',   rate: 10.65  },
    'DK': { currency: 'DKK', symbol: 'kr',   rate: 6.85   },
    'PL': { currency: 'PLN', symbol: 'zł',   rate: 3.95   },
    'CZ': { currency: 'CZK', symbol: 'Kč',   rate: 22.85  },
    'HU': { currency: 'HUF', symbol: 'Ft',   rate: 358    },
    'RO': { currency: 'RON', symbol: 'lei',  rate: 4.58   },
};

function convertCurrency(amountUSD, countryCode) {
    const d = exchangeRates[countryCode] || exchangeRates['US'];
    const a = (amountUSD * d.rate).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return `${d.symbol}${a} ${d.currency}`;
}

const countryLawyers = {
    'GB': { name: 'Oliver Thompson', position: 'Senior Recovery Solicitor',         specialty: 'Financial Fraud & Asset Recovery',  avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop' },
    'US': { name: 'Sarah Bennett',   position: 'Senior Financial Recovery Counsel', specialty: 'Crypto Fraud & Asset Recovery',     avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop' },
    'DE': { name: 'Hans Müller',     position: 'Asset Recovery Specialist',         specialty: 'International Investment Fraud',    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop' },
    'FR': { name: 'Amélie Laurent',  position: 'Legal Recovery Consultant',         specialty: 'Cybercrime & E-commerce Fraud',     avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop' },
    'IT': { name: 'Marco Rossi',     position: 'Financial Crime Investigator',      specialty: 'Bank & Forex Fraud',               avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop' },
    'ES': { name: 'Elena García',    position: 'Counsel for Asset Protection',      specialty: 'Romance & Phishing Scams',         avatar: 'https://images.unsplash.com/photo-1567532939847-8a59553bc575?q=80&w=200&auto=format&fit=crop' },
    'TR': { name: 'Can Yılmaz',      position: 'Recovery Specialist',               specialty: 'Trading & Investment Scams',       avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop' },
    'default': { name: 'Alex Johnson', position: 'Senior Recovery Counsel',         specialty: 'Digital Asset Recovery',           avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop' }
};

function populateDashboard(data) {
    const caseId           = generateCaseId();
    const filingDate       = getFormattedDate();
    const recoveryCategory = data.step1;
    const username         = data.fullName || data.email;
    const countryCode      = data.country;

    document.getElementById('dashboard-case-id').textContent      = caseId;
    document.getElementById('dashboard-username').textContent      = username;
    document.getElementById('dashboard-recovery-category').textContent = recoveryCategory.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    document.getElementById('dashboard-filing-date').textContent   = filingDate;
    document.getElementById('dashboard-case-id-detail').textContent = caseId;

    const converted = convertCurrency(500, countryCode);
    document.getElementById('consultation-amount').textContent = converted;
    const countrySelect = document.getElementById('country');
    document.getElementById('payment-country').textContent = countrySelect.options[countrySelect.selectedIndex].text;

    const counsel = countryLawyers[countryCode] || countryLawyers['default'];
    document.getElementById('lawyer-name').textContent     = counsel.name;
    document.getElementById('lawyer-position').textContent = counsel.position;
    document.getElementById('lawyer-specialty').textContent = counsel.specialty;
    const avatarImg = document.getElementById('lawyer-avatar');
    if (avatarImg) avatarImg.src = counsel.avatar;

    // Animate stat counters
    document.querySelectorAll('.case-statistics-card .stat-value').forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        let current  = 0;
        const tick   = () => {
            if (current < target) {
                current += Math.ceil(target / 50);
                if (current > target) current = target;
                stat.textContent = current;
                setTimeout(tick, 20);
            } else {
                stat.textContent = target;
            }
        };
        tick();
    });

    document.getElementById('loader-overlay').style.display = 'flex';
    setTimeout(() => {
        document.getElementById('loader-overlay').style.display      = 'none';
        document.getElementById('form-hero-section').style.display   = 'none';
        document.getElementById('claim-form-section').style.display  = 'none';
        document.getElementById('client-dashboard-section').style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(() => document.getElementById('success-banner').classList.add('animate'), 300);
    }, 2000);
}

// COPY WALLET ADDRESS
function setupCopyWallet() {
    const copyBtn            = document.querySelector('.copy-wallet-btn');
    const walletAddressSpan  = document.getElementById('bitcoin-wallet-address');
    const confirmationMessage = document.querySelector('.copy-confirmation-message');
    if (copyBtn && walletAddressSpan) {
        copyBtn.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(walletAddressSpan.textContent);
                confirmationMessage.style.display = 'block';
                setTimeout(() => { confirmationMessage.style.display = 'none'; }, 2000);
            } catch (err) {
                alert('Failed to copy wallet address. Please copy manually.');
            }
        });
    }
}

// PAYMENT NAVIGATION
function setupPaymentNavigation() {
    const payNowBtn          = document.getElementById('pay-now-btn');
    const mainDashboardGrid  = document.getElementById('main-dashboard-grid');
    const paymentPageSection = document.getElementById('payment-page-section');
    const backToDashboardBtn = document.getElementById('back-to-dashboard');

    if (payNowBtn && mainDashboardGrid && paymentPageSection) {
        payNowBtn.addEventListener('click', () => {
            mainDashboardGrid.style.display  = 'none';
            paymentPageSection.style.display = 'block';
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    if (backToDashboardBtn) {
        backToDashboardBtn.addEventListener('click', () => {
            paymentPageSection.style.display = 'none';
            mainDashboardGrid.style.display  = 'grid';
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

// =============================================
// EVENT LISTENERS
// =============================================
document.addEventListener('DOMContentLoaded', () => {

    // Theme toggle button — sync icon/label on load
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        applyTheme(current); // sync button state
        themeBtn.addEventListener('click', toggleTheme);
    }

    // Next buttons
    ['next-step-1', 'next-step-2', 'next-step-3', 'next-step-4'].forEach((id, index) => {
        const btn = document.getElementById(id);
        if (btn) btn.addEventListener('click', () => goToNextStep(index + 1));
    });

    // Back buttons
    ['back-step-2', 'back-step-3', 'back-step-4', 'back-step-5'].forEach((id, index) => {
        const btn = document.getElementById(id);
        if (btn) btn.addEventListener('click', () => goToPreviousStep(index + 2));
    });

    // Submit button
    const submitBtn = document.getElementById('submit-claim');
    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            if (validateStep5()) {
                formData.fullName = document.getElementById('full-name').value;
                formData.email    = document.getElementById('email').value;
                formData.country  = document.getElementById('country').value;
                formData.phone    = document.getElementById('phone').value;
                formData.password = document.getElementById('password').value;
                populateDashboard(formData);
            }
        });
    }

    // Bitcoin confirm payment
    const confirmBtn = document.getElementById('confirm-payment-btn');
    if (confirmBtn) {
        confirmBtn.addEventListener('click', () => {
            openModal('payment-modal');
            setTimeout(() => { window.location.href = './index.html'; }, 6500);
        });
    }

    // Initialize everything
    initializeOptionBoxes();
    initializeFileUpload();
    initializeStep5Logic();
    setupPasswordToggle();
    setupCopyWallet();
    setupPaymentNavigation();

    // Scroll to top
    const scrollBtn = document.getElementById('scrollToTop');
    if (scrollBtn) {
        window.addEventListener('scroll', () => {
            scrollBtn.classList.toggle('visible', window.pageYOffset > 300);
        });
        scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }
});