import type en from "./en.json";
import type es from "./es.json";

type Shape<Source> = {
  [Key in keyof Source]: Source[Key] extends string
    ? string
    : Shape<Source[Key]>;
};

type AssertComplete<Translation extends Source, Source> = Translation;

export type SpanishIsComplete = AssertComplete<typeof es, Shape<typeof en>>;
