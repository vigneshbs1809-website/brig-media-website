# Design reference

Source: https://snapa.sites.uprock.pro/
Page: Snapa — A New Standard for Instant Photography

Measured from 50 rendered elements at 1280 x 712px. This is a sample of the current document and state, not the original design source.

## Color palette

Only observed CSS colors are listed. Usage labels describe where a color was found. Hex is an sRGB preview; retain the original CSS value for its color space and transparency.

Usage | Original CSS value | sRGB hex | Observed root properties | Occurrences
--- | --- | --- | --- | ---
Text | rgb(222, 41, 0) | #DE2900 | --accent | 6
Text | rgb(1, 13, 24) | #010D18 | --text-dark | 1
Surface | rgb(250, 243, 239) | #FAF3EF | --bg | 4
Surface | rgb(251, 252, 253) | #FBFCFD |  | 2
Surface | rgb(1, 13, 24) | #010D18 | --text-dark | 1
Surface | rgb(255, 255, 255) | #FFFFFF | --text-color--text-alternate&lt;deleted\|variable-2688eaeb-df93-32fe-efb9-d54fbd7bd424&gt;, --base-color-neutral--white&lt;deleted\|variable-248be024-93cf-6ec4-8eec-0e9f047a83ae&gt;, --white, --bg-button | 1
Icon | rgb(255, 253, 255) | #FFFDFF | --text-primary | 3

## Typography

Role | Family | Size | Weight | Line height | Tracking | Text transform
--- | --- | --- | --- | --- | --- | ---
Heading | "General Sans", Arial, sans-serif | 31.9862px | 500 | 37.7437px | -1.59931px | none
Section heading | "General Sans", Arial, sans-serif | 126.612px | 500 | 149.402px | -12.6612px | none
Subheading | "General Sans", Arial, sans-serif | 29.3207px | 500 | 34.5984px | -1.75924px | none
Body | "General Sans", Arial, sans-serif | 31.9862px | 500 | 37.7437px | -1.59931px | none
Small text | "General Sans", Arial, sans-serif | 13.3276px | 500 | 17.3259px | -0.266552px | none

## Spacing

Value | Occurrences
--- | ---
2.5589px | 1
19.9914px | 6

## Layout gaps

Value | Occurrences
--- | ---
16px | 4

## Corner radii

Value | Occurrences
--- | ---
16.6595px | 4

## Shadows

No values observed in this sample.

## Motion durations

Value | Occurrences
--- | ---
0.6s | 2
0.3s | 1

## Motion easing

Value | Occurrences
--- | ---
ease | 3

### Accessible keyframe names

- spin

## Component recipes

Computed styles for the captured state. Selectors identify sampled elements; text and placeholders come from the page. Form values are excluded. These style specimens do not reconstruct child markup or uncaptured interaction states.

### Button 1

Observed text or placeholder: Order

```css
a.button.w-button {
  align-items: center;
  backdrop-filter: none;
  background-color: rgb(255, 255, 255);
  background-image: none;
  border-bottom-color: rgb(1, 13, 24);
  border-bottom-style: none;
  border-bottom-width: 0px;
  border-left-color: rgb(1, 13, 24);
  border-left-style: none;
  border-left-width: 0px;
  border-radius: 16.6595px;
  border-right-color: rgb(1, 13, 24);
  border-right-style: none;
  border-right-width: 0px;
  border-top-color: rgb(1, 13, 24);
  border-top-style: none;
  border-top-width: 0px;
  box-shadow: none;
  color: rgb(1, 13, 24);
  display: flex;
  font-family: "General Sans", Arial, sans-serif;
  font-size: 9.32931px;
  font-weight: 500;
  gap: normal;
  justify-content: center;
  letter-spacing: -0.186586px;
  line-height: 10.2622px;
  opacity: 1;
  padding-bottom: 0px;
  padding-left: 19.9914px;
  padding-right: 19.9914px;
  padding-top: 0px;
  text-transform: none;
}
```

Ancestor backgrounds (outermost first):

Layer | Background color | Background image | Opacity
--- | --- | --- | ---
1 | rgb(1, 13, 24) | none | 1

## Layout measurements

Element | Width | Display | Columns | Gap | Padding (T R B L)
--- | --- | --- | --- | --- | ---
main | 1280px | block | none | normal | 0px 0px 0px 0px
section | 1280px | flex | none | normal | 19.9914px 19.9914px 19.9914px 19.9914px
section | 1280px | block | none | normal | 0px 0px 0px 0px
section | 1280px | grid | 1280px | normal | 0px 0px 0px 0px
section | 1280px | grid | 1280px | normal | 0px 0px 0px 0px
section | 1280px | block | 1fr 1fr | normal | 0px 0px 0px 0px
section | 1280px | grid | 1280px | 16px | 0px 0px 0px 0px
section | 1280px | flex | none | normal | 0px 0px 0px 0px
section | 1280px | grid | 1280px | 16px | 0px 0px 0px 0px
footer | 1280px | flex | none | normal | 0px 0px 0px 0px

## Responsive conditions

- `screen and (max-width: 991px)`
- `screen and (max-width: 767px)`
- `screen and (max-width: 479px)`
- `(min-width: 768px)`
- `screen and (max-width: 1920px)`
- `screen and (max-width: 992px)`
- `screen and (max-width: 768px)`
- `screen and (max-width: 480px)`
- `screen and (max-width: 375px)`

## CSS custom properties

Names and values read from the root element; no new token names or ramps were generated.

Property | Value
--- | ---
--text-color--text-alternate&lt;deleted\|variable-2688eaeb-df93-32fe-efb9-d54fbd7bd424&gt; | #fff
--yellow | #d69716
--text-secondary | #fffdffcc
--base-color-system--error-red-dark&lt;deleted\|variable-f7a8b234-8033-a5d6-4d85-0326277c2bf8&gt; | #3b0b0b
--background-color--background-error&lt;deleted\|variable-89aecd3e-2fe8-312c-65a2-e3e7c57d326c&gt; | #f8e4e4
--base-color-brand--blue&lt;deleted\|variable-de000a4d-0fee-1f9e-af85-624658122d10&gt; | #2d62ff
--text-color--text-secondary&lt;deleted\|variable-0a60224d-1a94-b160-ae24-af3c6d95a994&gt; | #222
--text-color--text-primary&lt;deleted\|variable-7cd2a57e-6f21-74f7-6ce6-096306cecf3e&gt; | #000
--accent | #de2900
--text-tetriary | #ffffff80
--base-color-neutral--white&lt;deleted\|variable-248be024-93cf-6ec4-8eec-0e9f047a83ae&gt; | #fff
--accent-20 | #de290033
--base-color-system--warning-yellow-dark&lt;deleted\|variable-296491a7-483e-1229-36b5-e13808cc9004&gt; | #5e5515
--background-color--background-warning&lt;deleted\|variable-0aa1a7ce-e851-b6b5-66db-1a1a96e8e04b&gt; | #fcf8d8
--text-primary | #fffdff
--accent-40 | #de290066
--base-color-system--warning-yellow&lt;deleted\|variable-b0ee00e7-091a-a3f5-1619-b09d07f4475a&gt; | #fcf8d8
--white | white
--link-color--link-primary&lt;deleted\|variable-ad940cb5-1815-151e-2cbc-4f27dec2b1e5&gt; | #2d62ff
--background-color--background-tertiary&lt;deleted\|variable-6632d948-2d2d-2556-731d-05a71c92f234&gt; | #dd23bb
--base-color-neutral--black&lt;deleted\|variable-419fddc9-288d-5141-33c5-0873c4ce2f53&gt; | #000
--text-color--text-error&lt;deleted\|variable-4a51c5d2-820c-a0d9-b49e-0e5d273c964f&gt; | #3b0b0b
--bg | #faf3ef
--bg-button | white
--border-color--border-alternate&lt;deleted\|variable-551aa6d2-4bf8-6036-137a-78e1c71841a4&gt; | #222
--background-color--background-secondary&lt;deleted\|variable-2dd539ce-5be2-4493-8245-a883e87dab6d&gt; | #2d62ff
--base-color-brand--pink&lt;deleted\|variable-c4661572-8a15-7367-e98c-cc1a0987f6d1&gt; | #dd23bb
--base-color-system--error-red&lt;deleted\|variable-ad7a5e8d-bd95-fba4-5110-cbccfa2520c4&gt; | #f8e4e4
--border-color--border-primary&lt;deleted\|variable-d4c54ba4-ee41-67ce-58a5-5216ca039f83&gt; | #eee
--text-dark | #010d18
--accent-50 | #de290080
--background-color--background-primary&lt;deleted\|variable-9f6b6bb4-0795-c8ab-f302-bbebab6f2554&gt; | #000
--text-color--text-warning&lt;deleted\|variable-825aa1d8-b093-0b89-37c5-87d980df10f5&gt; | #5e5515
--base-color-neutral--neutral-lightest&lt;deleted\|variable-eede0174-1898-a99e-0c79-395339ec1911&gt; | #eee
--base-color-neutral--neutral-darker&lt;deleted\|variable-dda6ad91-259a-0202-f70f-965feb273058&gt; | #222

## Capture coverage

- 0 stylesheet(s) could not be inspected. Computed styles are still measured.
- Sampling excludes hidden elements and Sitepeel tools. Offscreen rendered elements may be included. Counts refer to the sample, not the entire website.
- Colors are CSS values, not a screenshot pixel palette. Images, compositing and gradients can affect their visible appearance.
- Hover, focus, active states, other viewport sizes, iframe documents and shadow trees need separate captures.
- No inferred brand personality, invented colors, placeholder copy or unobserved code is presented as a page measurement.
