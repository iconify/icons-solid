import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.e7c17vjcy {
  fill: currentColor;
  d: path("M3 16.075v-8.15L20.8 9.05q.125.9.163 1.663T21 12t-.038 1.288t-.162 1.662z");
}
</style><path class="e7c17vjcy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"material-symbols:beam-low-sharp"} {...others} />);
}

export default Component;
