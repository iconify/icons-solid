import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.djy430b7o {
  fill: currentColor;
  d: path("M18 3v3.995l3.664 3.258A1 1 0 0 1 22 11H2c0-.286.122-.558.336-.747l6.342-5.638a5 5 0 0 1 6.644 0l.678.603V3a1 1 0 0 1 2 0M9 22a5 5 0 0 1-5-5v-4h16v4a5 5 0 0 1-1.464 3.536A5 5 0 0 1 15 22v-4a3 3 0 1 0-6 0Z");
}
</style><path class="djy430b7o"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:cabin-alt-fill-round"} {...others} />);
}

export default Component;
