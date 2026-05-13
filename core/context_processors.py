from administration.models import companydetails, service

def company_details_processor(request):
    try:
        company_links = companydetails.objects.first()
    except Exception:
        company_links = None
    try:
        services = service.objects.all()
    except Exception:
        services = []
    return {'company_links': company_links, 'services': services}
