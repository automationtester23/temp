source "$HOME/.rye/env"    
rye init flaskhtmx  
cd flaskhtmx
rye pin 3.12
cat .python-version   
rye add "flask[dotenv]" jinja-partials feedparser
rye sync 
rye run flask run  
source .venv/bin/activate  
rye add pymongo     
rye sync
rye add flask_restful
rye sync 
flask run