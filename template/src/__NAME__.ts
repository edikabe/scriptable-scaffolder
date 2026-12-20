// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: blue; icon-glyph: sf:sparkles;
/*
MIT License

Copyright (c) 2026 Edikabe

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/

function message(parameter: string) {
  return parameter || "Hello!";
}

const widget = new ListWidget();
const text = message(String(args.widgetParameter ?? "").trim());
const family = config.widgetFamily;
const compact = family === "accessoryInline" || family === "accessoryCircular";
if (!compact) widget.addText(Script.name());
const label = widget.addText(text);
if (compact) {
  label.lineLimit = 1;
  label.minimumScaleFactor = 0.6;
  if (family === "accessoryCircular") label.centerAlignText();
}
Script.setWidget(widget);
if (!config.runsInWidget) await widget.presentSmall();
Script.complete();
