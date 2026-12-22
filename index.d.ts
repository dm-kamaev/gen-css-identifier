declare class GenCssIdentifierError extends Error {
  constructor(message: string);
}

declare class Generator {
  /**
   * @param alphabet - string or list of characters, default 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
   * @param options.prefix - prefix for every generated identifier
   * @param options.notStartsWith - identifier can't start with these characters (string or array from alphabet)
   */
  constructor(
    alphabet?: string | string[],
    options?: { prefix?: string; notStartsWith?: string | string[] }
  );
  /** skip listed identifiers, chainable */
  except(except: string | string[]): this;
  /** next unique identifier (with prefix applied) */
  next(): string;
  /** stable mapping: same key always returns the same identifier */
  getFor(key: string): string;
}

declare namespace Generator {
  export { GenCssIdentifierError };
}

export = Generator;
