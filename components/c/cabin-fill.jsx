import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cv3e3k0bs {
  fill: currentColor;
  d: path("M18 3v3.921l1.976 1.729c.412.361.717.828.884 1.35H3.14c.167-.522.472-.989.884-1.35l6-5.25a3 3 0 0 1 3.952 0L16 5.171V3a1 1 0 0 1 2 0m3 16a3 3 0 0 1-3 3h-3v-5a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v5H6a3 3 0 0 1-3-3v-7h18Z");
}
</style><path class="cv3e3k0bs"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:cabin-fill"} {...others} />);
}

export default Component;
