import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.i8_q30bes {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 20h18M3 20V8a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v12M7 8h2m-2 4h2m-1 4v4m9-9v3a2 2 0 1 0 4 0v-3a2 2 0 1 0-4 0m2 5v4");
}

.pgnay3bcd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M13 20H3V8a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4Zm4-9a2 2 0 1 1 4 0v3a2 2 0 1 1-4 0Z");
}
</style><g class="ft5dv1b6b"><path class="pgnay3bcd"/><path class="i8_q30bes"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:building-tree-duotone-round"} {...others} />);
}

export default Component;
