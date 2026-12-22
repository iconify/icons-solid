import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.dwxb8orqw {
  d: path("m4.707 1.293l14 14a.999.999 0 1 1-1.414 1.414l-14-14a.999.999 0 1 1 1.414-1.414");
}

.u5n3d-jpw {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m5 3l10 10v4.382a2 2 0 0 1-1.106 1.789l-2.552 1.276A1.618 1.618 0 0 1 9 19v-6.586L3.586 7A2 2 0 0 1 3 5.586V5a2 2 0 0 1 2-2m11.121 6.879L9.243 3H19a2 2 0 0 1 2 2v.586A2 2 0 0 1 20.414 7l-3.586 3.586Z");
}
</style><g class="cuyn6tgcc"><path class="u5n3d-jpw"/><path class="dwxb8orqw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:filter-off-bulk"} {...others} />);
}

export default Component;
