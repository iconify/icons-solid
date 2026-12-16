import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.d-3pa3b1p {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M32.847 12.58a5.01 5.01 0 0 1 5.01 5.011v18.517a5.01 5.01 0 0 1-5.01 5.01H15.153a5.01 5.01 0 0 1-5.01-5.01V17.59a5.01 5.01 0 0 1 5.01-5.01zm-13.433 5.67v17.2m-2.294 5.669V43.5m2.294-39v8.08m8.606 5.773V35.55m2.293 5.569V43.5m-2.293-39v8.08M14.828 4.5h17.198");
}
</style><path class="d-3pa3b1p"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:packmate"} {...others} />);
}

export default Component;
