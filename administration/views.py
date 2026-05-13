from django.shortcuts import render

# Create your views here.
from .models import service, companydetails, homepage as HomepageModel
from .models import AboutPage


def home(request):
       
    company_links = companydetails.objects.first()
    services = service.objects.all()

    context = {
        
        "company_links": company_links,
        "services": services,
    }

    return render(request, "home.html", context)

def services(request):
    stack = service.objects.all()
    return render(request, 'services.html', {'title': 'The Stack', 'stack': stack})

def homepage(request):
    homepage_content = HomepageModel.objects.first()
    return render(request, 'homepage.html', {'homepage_content': homepage_content})

def about(request):
    about_data = AboutPage.objects.first()
    return render(request, 'about.html', {'about': about_data})

def RecruitmentDashboard(request):
    recruitment= RecruitmentDashboard.objects.all()
    return render(request, 'RecruitmentDashboard.html', {'recruit': recruitment})

def job(request):
    jobs_opening = job.objects.all()
    return render(request, 'job.html', {'jobs': jobs_opening})

def application(request):
    applications_open = application.objects.all() 
    return render(request, 'application.html', {'applications': applications_open})