import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.gfcx977il {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m17.707 17.707l-5 5a1 1 0 0 1-1.414 0l-10-10a1 1 0 0 1 0-1.414l10-10a1 1 0 0 1 1.414 0l10 10a1 1 0 0 1 0 1.414Z");
}

.keer_nbts {
  d: path("M11 7a1.002 1.002 0 0 1 1.707-.707l5 5A1 1 0 0 1 17 13h-5a1 1 0 0 1-1-1Zm2 4h1.586L13 9.414Z");
}
</style><g class="cuyn6tgcc"><path class="gfcx977il"/><path class="keer_nbts"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:diamond-progress-quarter-bulk-sharp"} {...others} />);
}

export default Component;
