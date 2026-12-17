REGION ?= eu-west-3
BOOT = terraform -chdir=infra/bootstrap
MAIN = terraform -chdir=infra/main

bootstrap:      ## Étape 0 : état distant + rôles OIDC (GITHUB_REPO=owner/repo)
	$(BOOT) init && $(BOOT) apply -var="github_repo=$(GITHUB_REPO)" -var="region=$(REGION)"

init:
	$(MAIN) init -backend-config="bucket=$$($(BOOT) output -raw state_bucket)" \
	  -backend-config="dynamodb_table=$$($(BOOT) output -raw lock_table)" -backend-config="region=$(REGION)"

plan:    ; $(MAIN) plan
destroy: ; $(MAIN) destroy
test:    ; cd app && npm ci && npm test
run:     ; cd app && API_TOKEN=dev-token npm start
