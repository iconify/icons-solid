import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.dh21s4xdt {
  d: path("M9 5a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0Zm8 0a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0ZM4 8h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2m15 9.414V21a1 1 0 0 1-2 0v-3.586l-1.293 1.293a.999.999 0 1 1-1.414-1.414l3-3a1 1 0 0 1 1.414 0l3 3a.999.999 0 1 1-1.414 1.414Z");
}

.qmhxf6b5b {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 4h8a5 5 0 0 1 5 5v2.529a1 1 0 0 1-1.499.867A2.9 2.9 0 0 0 18.018 12h-.03a3 3 0 0 0-2.113.875l-3 3a3.006 3.006 0 0 0 0 4.25l.168.168A1 1 0 0 1 12.336 22H8a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5");
}
</style><g class="cuyn6tgcc"><path class="qmhxf6b5b"/><path class="dh21s4xdt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:calendar-upload-corner-bulk-round"} {...others} />);
}

export default Component;
