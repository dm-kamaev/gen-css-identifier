.PHONY: test lint create_badges publish

test:
	npx jest --coverage

lint:
	npx eslint .

create_badges:
	npx coverage-badges

publish:
	npm publish --access public
