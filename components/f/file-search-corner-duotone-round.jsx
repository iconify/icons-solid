import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.s6poybber {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 9v2.238a6.832 6.832 0 0 0-7.529 8.784V21H9a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h4Zm-6-3a2.003 2.003 0 0 0 2 2h2l-4-4Z");
}

.y2mm_6bie {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H9a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h2.471M19 11.173V9m-6-6l6 6m-6-6v4a2 2 0 0 0 2 2h4m1 11a2.828 2.828 0 1 1-4-4a2.828 2.828 0 0 1 4 4m0 0l2 2");
}
</style><g class="ft5dv1b6b"><path class="s6poybber"/><path class="y2mm_6bie"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:file-search-corner-duotone-round"} {...others} />);
}

export default Component;
