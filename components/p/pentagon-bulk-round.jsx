import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.ew0op4b7o {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M15.155 22h-6.31a5 5 0 0 1-4.824-3.684l-1.684-6.17a5 5 0 0 1 1.755-5.263L8.931 3.12a5 5 0 0 1 6.138 0l4.839 3.763a5 5 0 0 1 1.755 5.263l-1.684 6.17A5 5 0 0 1 15.155 22");
}

.ydbiqoeqi {
  d: path("M8.845 22a5 5 0 0 1-4.824-3.684l-1.684-6.17a5 5 0 0 1 1.755-5.263L8.931 3.12a5 5 0 0 1 6.138 0l4.839 3.763a5 5 0 0 1 1.755 5.263l-1.684 6.17A5 5 0 0 1 15.155 22Zm6.31-2a3 3 0 0 0 2.894-2.21l1.684-6.17a3 3 0 0 0-1.052-3.158l-4.839-3.763a3 3 0 0 0-3.684 0L5.319 8.462a3 3 0 0 0-1.052 3.158l1.684 6.17A3 3 0 0 0 8.845 20Z");
}
</style><g class="cuyn6tgcc"><path class="ew0op4b7o"/><path class="ydbiqoeqi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:pentagon-bulk-round"} {...others} />);
}

export default Component;
