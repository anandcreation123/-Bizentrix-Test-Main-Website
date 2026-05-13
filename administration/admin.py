from django.contrib import admin

# Register your models here.
from .models import *

admin.site.register(companydetails)
admin.site.register(service)
admin.site.register(homepage)
admin.site.register(AboutPage)
admin.site.register(RecruitmentDashboard)
admin.site.register(job)
admin.site.register(Application)

