import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.d1hkvr3dc {
  d: path("M12 8v5a1 1 0 0 1-2 0V8a1 1 0 0 1 2 0m10 6a1 1 0 0 1-2 0v-4a1 1 0 0 1 2 0Zm-11 1h.01a1 1 0 0 1 0 2H11a1 1 0 0 1 0-2");
}

.dyo4c8bkh {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 7a1 1 0 0 1 1-1h15a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1Z");
}
</style><g class="cuyn6tgcc"><path class="dyo4c8bkh"/><path class="d1hkvr3dc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:battery-warning-bulk-sharp"} {...others} />);
}

export default Component;
