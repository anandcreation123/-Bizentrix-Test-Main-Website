from django.shortcuts import render, redirect

from administration.models import (
    service, 
    companydetails, 
    homepage as HomepageModel,
    AboutPage,
    RecruitmentDashboard as RecruitmentDashboardModel,
    job as JobModel,
    Application as ApplicationModel
)

# Create your views here.
def home(request):
       
    company_links = companydetails.objects.first()
    services = service.objects.all()
    homepage_content = HomepageModel.objects.first()

    context = {
        
        "company_links": company_links,
        "services": services,
        "homepage_content": homepage_content,
    }

    return render(request, "home.html", context)

def about(request):
    about_data = AboutPage.objects.first()
    return render(request, 'about.html', {'about': about_data})

def services(request):
    stack = service.objects.all()
    return render(request, 'services.html', {'title': 'The Stack', 'stack': stack})

def homepage(request):
    homepage_content = HomepageModel.objects.first()
    return render(request, 'homepage.html', {'homepage_content': homepage_content})

def portfolio(request):
    return render(request, 'portfolio.html', {'title': 'Portfolio'})

def contact(request):
    return render(request, 'contact.html', {'title': 'Contact Us'})

def terms(request):
    return render(request, 'terms.html', {'title': 'Terms & Conditions'})

def privacy(request):
    return render(request, 'privacy.html', {'title': 'Privacy Policy'})

def page_not_found(request, exception=None):
    return render(request, '404.html', {'title': 'Page Not Found'}, status=404)

def dashboard(request):
    if request.method == "POST":
        name = request.POST.get('name')
        email = request.POST.get('email')
        phone = request.POST.get('phone')
        portfolio = request.POST.get('portfolio')
        resume = request.FILES.get('resume')
        cover_letter = request.POST.get('cover_letter')
        
        # Save the application
        if name and email:
            ApplicationModel.objects.create(
                name=name,
                email=email,
                phone=phone,
                portfolio=portfolio,
                resume=resume,
                cover_letter=cover_letter
            )
        # Redirect to the same page after POST to avoid "Confirm Form Resubmission"
        return redirect('dashboard')

    company_links = companydetails.objects.first()
    recruit = RecruitmentDashboardModel.objects.all()
    jobs = JobModel.objects.first()
    
    context = {
        'title': 'Dashboard',
        'company_links': company_links,
        'recruit': recruit,
        'jobs': jobs,
    }
    return render(request, 'dashboard.html', context)

def RecruitmentDashboard(request):
    recruit = RecruitmentDashboardModel.objects.all()
    return render(request, 'RecruitmentDashboard.html', {'recruit': recruit})

def job(request):
    jobs = JobModel.objects.all()
    return render(request, 'job.html', {'jobs': jobs})

def application(request):
     if request.method == "POST":
        form = application(request.POST, request.FILES)
        if form.is_valid():
            form.save()
            return render(request, "dashboard.html", {"success": True})

        else:
            form = application()

        return render(request, "dashboard.html", {"form": form})