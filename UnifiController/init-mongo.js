db.getSiblingDB("unifi").createUser({user: "Your_UserName", pwd: "Your_Password", roles: [{role: "dbOwner", db: "unifi"}]});
db.getSiblingDB("unifi_stat").createUser({user: "Your_UserName", pwd: "Your_Password", roles: [{role: "dbOwner", db: "unifi_stat"}]});
