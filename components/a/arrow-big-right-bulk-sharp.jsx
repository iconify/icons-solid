import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.hciw-nbzq {
  d: path("M3 9a1 1 0 0 1 1-1h7V4a1.002 1.002 0 0 1 1.707-.707l8 8a1 1 0 0 1 0 1.414l-8 8A1 1 0 0 1 11 20v-4H4a1 1 0 0 1-1-1Zm2 5h7a1 1 0 0 1 1 1v2.586L18.586 12L13 6.414V9a1 1 0 0 1-1 1H5Z");
}

.n817tdbsh {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 15V9a1 1 0 0 1 1-1h7V4a1.002 1.002 0 0 1 1.707-.707l8 8a1 1 0 0 1 0 1.414l-8 8A1 1 0 0 1 11 20v-4H4a1 1 0 0 1-1-1");
}
</style><g class="cuyn6tgcc"><path class="n817tdbsh"/><path class="hciw-nbzq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:arrow-big-right-bulk-sharp"} {...others} />);
}

export default Component;
