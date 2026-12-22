import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.il9f-9eke {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.471 21H4V10l8-7l7.632 6.678M20 20a2.828 2.828 0 1 1-4-4a2.828 2.828 0 0 1 4 4m0 0l2 2");
}

.sohv5jb6w {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m18.973 10.431l-1.783.749a1 1 0 0 1-.234.066a6.83 6.83 0 0 0-5.485 8.772V21H4V10l8-7l7.632 6.678Z");
}
</style><g class="ft5dv1b6b"><path class="sohv5jb6w"/><path class="il9f-9eke"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:house-search-corner-duotone-sharp"} {...others} />);
}

export default Component;
