import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.qdmx50bqr {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9 2a1 1 0 0 1 1 1v4a1 1 0 0 1-2 0V4H5a1 1 0 0 1 0-2Zm8 4a1 1 0 0 1 1 1v4a1 1 0 0 1-2 0V8h-3a1 1 0 0 1 0-2Zm4 8a1 1 0 0 1 1 1v4a1 1 0 0 1-2 0v-3h-3a1 1 0 0 1 0-2Z");
}

.y961-959x {
  d: path("M8.293 2.293a.999.999 0 1 1 1.414 1.414l-6 6a.999.999 0 1 1-1.414-1.414Zm8 4a.999.999 0 1 1 1.414 1.414l-6 6a.999.999 0 1 1-1.414-1.414Zm4 8a.999.999 0 1 1 1.414 1.414l-6 6a.999.999 0 1 1-1.414-1.414Z");
}
</style><g class="cuyn6tgcc"><path class="qdmx50bqr"/><path class="y961-959x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:parallel-bulk-sharp"} {...others} />);
}

export default Component;
