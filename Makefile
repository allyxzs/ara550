.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara550 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara550 demo

grafico:
	./bin/ara550 grafico > assets/grafico.svg

serve:
	./bin/ara550 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara550 grafico > /tmp/ara550-grafico-check.svg
	diff assets/grafico.svg /tmp/ara550-grafico-check.svg
	./bin/ara550 demo > /dev/null

clean:
	rm -rf node_modules dist
