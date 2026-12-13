import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.a8tf071ib {
  d: path("M4 11V6C4 3.79086 5.79086 2 8 2H14L20 8V11M14 2V5C14 6.65685 15.3431 8 17 8H20");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.tjq-jnm8g {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M5.75 22.25L5.75 15.25L8.25 19.59L10.75 15.25L10.75 22.25M14.25 15.25L16.25 15.25C17.3546 15.25 18.25 16.1454 18.25 17.25L18.25 20.25C18.25 21.3546 17.3546 22.25 16.25 22.25L14.25 22.25Z");
}
</style><g class="nrj6p8qat"><path class="a8tf071ib"/><path class="tjq-jnm8g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:file-md"} {...others} />);
}

export default Component;
