from django.db import models

# Create your models here.


    
class companydetails(models.Model):
    name= models.CharField(max_length=100)
    logo = models.ImageField(upload_to='company_logos/')
    description = models.TextField()
    Instagram = models.URLField()
    Linkedin = models.URLField()
    whatsapp = models.URLField()
    email = models.EmailField()
    Phonenumber = models.CharField(max_length=15)
    location = models.CharField(max_length=100)
    def __str__(self):
        return self.name
    
class service(models.Model):
    number = models.CharField(max_length=20)
    title = models.CharField(max_length=150)
    description = models.TextField()
    def __str__(self):
        return self.title
    
class homepage(models.Model):
    title = models.CharField(max_length=150)
    heading = models.CharField(max_length=150)
    description = models.TextField()
    heading2 = models.CharField(max_length=150)
    description2 = models.TextField()
    image = models.ImageField(upload_to='home_images/')
    heading3 = models.CharField(max_length=150)
    description3 = models.TextField()

    def __str__(self):
        return self.title

class AboutPage(models.Model):
    title = models.CharField(max_length=150)
    heading = models.CharField(max_length=150)
    description = models.TextField()
    label = models.CharField(max_length=150)
    caption = models.CharField(max_length=150)
    summary = models.TextField()

    def __str__(self):
        return self.title

class RecruitmentDashboard(models.Model):
    title = models.CharField(max_length=150)
    number= models.CharField(max_length=150)
    def __str__(self):
        return self.title
    
class job(models.Model):
    heading = models.CharField(max_length=150)
    title = models.CharField(max_length=150)
    overview = models.TextField()
    responsibilities = models.TextField()
    skills = models.TextField()
    qualifications = models.TextField()
    location = models.CharField(max_length=100)
    employment_type = models.CharField(max_length=50)
    experience = models.CharField(max_length=50)
    salary = models.CharField(max_length=100)
    department = models.CharField(max_length=100)
    benefits = models.TextField()
    def __str__(self):
        return self.title
    
class Application(models.Model):
    name = models.CharField(max_length=200)
    email = models.EmailField()
    phone = models.CharField(max_length=15)
    portfolio = models.URLField(blank=True)
    resume = models.FileField(upload_to="resumes/")
    cover_letter = models.TextField()
    applied_at = models.DateTimeField(auto_now_add=True)
    def __str__(self):
        return self.name


   




     





 





    

   

    

    

    




