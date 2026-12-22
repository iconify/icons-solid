import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.mit9jfbmb {
  d: path("M15 9a1.416 1.416 0 0 1 1 2.414L13.414 14a2 2 0 0 1-2.828 0L8 11.414A1.416 1.416 0 0 1 9 9Zm-4.586 2L12 12.586L13.586 11Z");
}

.rouy9z-1f {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9 9h6a1.416 1.416 0 0 1 1 2.414L13.414 14a2 2 0 0 1-2.828 0L8 11.414A1.416 1.416 0 0 1 9 9");
}
</style><g class="cuyn6tgcc"><path class="rouy9z-1f"/><path class="mit9jfbmb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:caret-down-bulk-round"} {...others} />);
}

export default Component;
