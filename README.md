<<<<<<< HEAD
# Unifi-Controller
=======
# dependencies
#
you need to install Docker on your Mashine.

Or just follow the Steps:
- wget -q https://github.com/ibrch/Unifi-Controller/  /to download the repository on your machine 
- chmod +x dependencies.sh / to give the script execution permession
- ./dependencies.sh / to run the script
#

# Edit follwoing Attributes
In the Folder UnifiController Edit the Dockercompose file
Edit Lines 10, 11 and add your UserName and Password for the 
MongoDB
Also Edit init-mongo.js file and add on Lines 1,2 the UserName and Password you choose.

#

# Docker-Compose 
From inside UnifiController run
docker compose up -d
>>>>>>> c3978ad (Push Remote Repo)
