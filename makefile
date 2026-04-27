# ============================
#	   GIT SHORTCUTS
# ============================

BRANCH := $(shell git rev-parse --abbrev-ref HEAD)

status:
	git status

pull:
	git pull

push:
	git push

add:
	git add .

commit:
	git commit -m "$(m)"

sync:
	git pull && git push

new-branch:
	git checkout -b $(b)

switch:
	git checkout $(b)

delete-branch:
	git branch -d $(b)

delete-remote:
	git push origin --delete $(b)

log:
	git log --oneline --graph --decorate

diff:
	git diff

staged:
	git diff --staged
