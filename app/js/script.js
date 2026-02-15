let fullUserName = "Laura Anderson";
let experienceItms = [];


function loadDataFromJson() {
    return fetch('data.json')
        .then(function (response) {
            if (!response.ok) {
                throw new Error('HTTP ' + response.status);
            }
            return response.json();
        })
        .catch(function (err) {
            console.error('loadDataFromJson:', err);
            return null;
        });
}

function setUserName() {
    const firstNameElement = document.querySelector('.header-section .first-name');
    const surnameElement = document.querySelector('.header-section .surname');
    
    if (firstNameElement && surnameElement) {
        const nameParts = fullUserName.split(' ');
        firstNameElement.textContent = nameParts[0] || '';
        surnameElement.textContent = nameParts.slice(1).join(' ') || '';
    }
}

document.addEventListener('DOMContentLoaded', function () {
    loadDataFromJson().then(function (data) {
        if (data) {
            if (data.personal) {
                fullUserName = [data.personal.firstName, data.personal.lastName].filter(Boolean).join(' ') || fullUserName;
            }
            if (Array.isArray(data.experience)) {
                experienceItms = data.experience;
            }
            setUserName();
            renderExperienceItems();
        }
        initSectionToggles();
    });
});


function renderExperienceItems() {
    const experienceSection = document.querySelector('.experience-section');
    if (!experienceSection) return;

    experienceItms.forEach(item => {
        const timelineItem = document.createElement('div');
        timelineItem.classList.add('timeline-item');

        const timelineMarker = document.createElement('div');
        timelineMarker.classList.add('timeline-marker');

        const timelineContent = document.createElement('div');
        timelineContent.classList.add('timeline-content');
        
        const jobHeader = document.createElement('div');
        jobHeader.classList.add('job-header');

        const jobTitle = document.createElement('div');
        jobTitle.classList.add('job-title');

        const jobTitleText = document.createElement('h3');
        jobTitleText.textContent = item.title;

        const jobSubtitle = document.createElement('h4');
        jobSubtitle.textContent = item.subtitle;

        const jobDate = document.createElement('p');
        jobDate.textContent = item.date;

        const companyInfo = document.createElement('div');
        companyInfo.classList.add('company-info');
        
        const companyName = document.createElement('h4');
        companyName.textContent = item.company;

        const companyDescription = document.createElement('p');
        companyDescription.textContent = item.description;

        jobTitle.appendChild(jobTitleText);
        jobTitle.appendChild(jobSubtitle);
        jobTitle.appendChild(jobDate);

        companyInfo.appendChild(companyName);
        companyInfo.appendChild(companyDescription);

        jobHeader.appendChild(jobTitle);
        jobHeader.appendChild(companyInfo);

        timelineContent.appendChild(jobHeader);

        timelineItem.appendChild(timelineMarker);
        timelineItem.appendChild(timelineContent);

        experienceSection.appendChild(timelineItem);
    });
}


function initSectionToggles() {
    const experienceTitle = document.querySelector('.experience-section .main-section-title');
    if (experienceTitle) {
        experienceTitle.addEventListener('click', function() {
            const arrow = this.querySelector('i');
            const section = this.closest('.experience-section');
            const content = section.querySelectorAll('.timeline-item');
            
            content.forEach(item => {
                item.classList.toggle('section-content-hidden');
            });
            
            if (arrow) {
                arrow.classList.toggle('rotated');
            }
        });
    }
    
    const educationTitle = document.querySelector('.education-section .education');
    if (educationTitle) {
        educationTitle.addEventListener('click', function() {
            const arrow = this.querySelector('i');
            const section = this.closest('.education-section');
            const content = section.querySelectorAll('.timeline-item');
            
            content.forEach(item => {
                item.classList.toggle('section-content-hidden');
            });
            
            if (arrow) {
                arrow.classList.toggle('rotated');
            }
        });
    }   
    
    const referenceTitle = document.querySelector('.references-section .main-section-title');
    if (referenceTitle) {
        referenceTitle.addEventListener('click', function() {
            const arrow = this.querySelector('i');
            const section = this.closest('.references-section');
            const content = section.querySelectorAll('.reference-item');


        content.forEach(item => {
            item.classList.toggle('section-content-hidden');
        });

        if(arrow) {
            arrow.classList.toggle('rotated');
        }
    });
  }
}