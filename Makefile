.PHONY: test test_types lint create_badges publish

test:
	npx jest --coverage

test_types:
	npx tsc --noEmit -p tsconfig.type-tests.json

lint:
	npx eslint .

create_badges:
	npx coverage-badges

publish:
	npm publish --access public
