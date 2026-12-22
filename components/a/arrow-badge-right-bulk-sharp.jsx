import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.a--fg7bmr {
  d: path("M4 20a1.002 1.002 0 0 1-.707-1.707L9.586 12L3.293 5.707A1 1 0 0 1 4 4h9c.265 0 .52.105.707.293l7 7a1 1 0 0 1 0 1.414l-7 7A1 1 0 0 1 13 20Zm8.586-2l6-6l-6-6H6.414l5.293 5.293a1 1 0 0 1 0 1.414L6.414 18Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.hrbt-cbqs {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 20H4a1.002 1.002 0 0 1-.707-1.707L9.586 12L3.293 5.707A1 1 0 0 1 4 4h9c.265 0 .52.105.707.293l7 7a1 1 0 0 1 0 1.414l-7 7A1 1 0 0 1 13 20");
}
</style><g class="cuyn6tgcc"><path class="hrbt-cbqs"/><path class="a--fg7bmr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:arrow-badge-right-bulk-sharp"} {...others} />);
}

export default Component;
