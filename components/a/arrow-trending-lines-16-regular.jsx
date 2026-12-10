import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":16,"height":16};
const content = `<style>.ng1algb9t {
  fill: currentColor;
  d: path("M3.5 11a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2a.5.5 0 0 1 .5-.5m3-3a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-1 0v-5a.5.5 0 0 1 .5-.5m3 2a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-1 0v-3a.5.5 0 0 1 .5-.5m3-3a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0v-6a.5.5 0 0 1 .5-.5m1-5a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-1 0V3.707L9.853 6.854a.5.5 0 0 1-.707 0L7 4.707L2.853 8.854a.5.5 0 1 1-.707-.708l4.5-4.5a.48.48 0 0 1 .707 0L9.5 5.793L12.293 3H10.5a.5.5 0 1 1 0-1z");
}
</style><path class="ng1algb9t"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fluent:arrow-trending-lines-16-regular"} {...others} />);
}

export default Component;
