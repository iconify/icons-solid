import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.bava9fbnj {
  fill: currentColor;
  d: path("M18 3v3.995l3.664 3.258A1 1 0 0 1 22 11H2c0-.286.122-.558.336-.747l2-1.778v-.001l5.671-5.04a3 3 0 0 1 3.986 0L16 5.218V3a1 1 0 0 1 2 0M9 22H7a3 3 0 0 1-3-3v-6h16v6a3 3 0 0 1-3 3h-2v-5a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2Z");
}
</style><path class="bava9fbnj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:cabin-alt-fill"} {...others} />);
}

export default Component;
