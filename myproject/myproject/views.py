from django.shortcuts import render


def home(request):
    """Render the existing DietWise interface as the Django homepage."""
    return render(request, "index.html")
