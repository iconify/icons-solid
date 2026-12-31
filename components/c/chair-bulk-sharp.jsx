import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.huo3d1kkp {
  d: path("M7 12h10a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2m1 9a1 1 0 0 1-2 0v-4a1 1 0 0 1 2 0Zm10 0a1 1 0 0 1-2 0v-4a1 1 0 0 1 2 0Z");
}

.s3t4igbwq {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M17.905 12H19a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h1.095l.91-9.1A1 1 0 0 1 8 2h8a1 1 0 0 1 .995.9Z");
}
</style><g class="cuyn6tgcc"><path class="s3t4igbwq"/><path class="huo3d1kkp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:chair-bulk-sharp"} {...others} />);
}

export default Component;
