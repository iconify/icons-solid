import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.e7tfntbce {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6.535M3 16l4-4a1.415 1.415 0 0 1 2 0l3 3a1.41 1.41 0 0 0 1.587.287M12 8a1 1 0 1 0 2 0a1 1 0 0 0-2 0m6 7v3m0 3h.01");
}

.ft5dv1b6b {
  fill: none;
}

.ifhmx1a3c {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 5v6.535h-1A4 4 0 0 0 14 15v6H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2");
}
</style><g class="ft5dv1b6b"><path class="ifhmx1a3c"/><path class="e7tfntbce"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:image-warning-corner-duotone"} {...others} />);
}

export default Component;
