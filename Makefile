PORT ?= 8000
URL  := http://localhost:$(PORT)

.DEFAULT_GOAL := help
.PHONY: help dev serve open

help: ## Show available targets
	@echo "Available targets:"
	@echo "  make dev   [PORT=8000]  Start server bound to localhost (127.0.0.1)"
	@echo "  make serve [PORT=8000]  Start server bound to all interfaces (0.0.0.0)"
	@echo "  make open  [PORT=8000]  Open $(URL) in the default browser"

dev: ## Start server bound to localhost only
	node server.js $(PORT) 127.0.0.1

serve: ## Start server bound to all interfaces (0.0.0.0)
	node server.js $(PORT) 0.0.0.0

open: ## Open the site in the default browser
ifeq ($(OS),Windows_NT)
	cmd /c start "" "$(URL)"
else
	open "$(URL)" 2>/dev/null || xdg-open "$(URL)"
endif
