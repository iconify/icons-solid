import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cuyn6tgcc {
  fill: currentColor;
}

.huo3d1kkp {
  d: path("M7 12h10a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2m1 9a1 1 0 0 1-2 0v-4a1 1 0 0 1 2 0Zm10 0a1 1 0 0 1-2 0v-4a1 1 0 0 1 2 0Z");
}

.m5jtc3bpz {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M17.919 12.144A3 3 0 0 1 17 18H7a3 3 0 0 1-.919-5.856l.744-7.443A3 3 0 0 1 9.81 2h4.38a3 3 0 0 1 2.985 2.701Z");
}
</style><g class="cuyn6tgcc"><path class="m5jtc3bpz"/><path class="huo3d1kkp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:chair-bulk"} {...others} />);
}

export default Component;
