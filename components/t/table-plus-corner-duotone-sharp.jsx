import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.a6o2cwb4r {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 11h-1.762a4.005 4.005 0 0 0-4.004 2.635a1 1 0 0 1-.599.599c-.476.17-.914.43-1.291.766H11v5H4V4h16Z");
}

.ft5dv1b6b {
  fill: none;
}

.qf9mp4bkn {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.127 20H4V4h16v7.127M4 9h16M4 15h7.535M12 4v5m3 9h6m-3-3v6");
}
</style><g class="ft5dv1b6b"><path class="a6o2cwb4r"/><path class="qf9mp4bkn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:table-plus-corner-duotone-sharp"} {...others} />);
}

export default Component;
