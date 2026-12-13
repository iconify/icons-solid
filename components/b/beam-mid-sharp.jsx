import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.i7xo95b6a {
  fill: currentColor;
  d: path("M21 12q0 1.825-.312 3.638t-1.063 3.512L3 15.825v-7.65L19.625 4.85q.725 1.65 1.05 3.45T21 12");
}
</style><path class="i7xo95b6a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"material-symbols:beam-mid-sharp"} {...others} />);
}

export default Component;
