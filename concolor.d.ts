type TemplateTag = (
  strings: TemplateStringsArray,
  ...values: unknown[]
) => string;

type TagFunction = ((text: string) => string) & TemplateTag;

type Color =
  'black' | 'red' | 'green' | 'yellow' | 'blue' | 'magenta' | 'cyan' | 'white';

type Shorthand =
  | 'b'
  | 'i'
  | 'u'
  | 'em'
  | 'error'
  | 'info'
  | 'warn'
  | 'debug'
  | 'success'
  | 'fail'
  | Color;

type Theme = Record<string, TagFunction> & TemplateTag;

declare const concolor: Record<Shorthand, TagFunction> &
  TemplateTag & {
    (styles: string): TagFunction;
    (theme: Record<string, string>): Theme;
  };

export = concolor;
