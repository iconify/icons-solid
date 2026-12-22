import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.mk89pkbev {
  fill: currentColor;
  d: path("M2 12V8a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v4a4 4 0 0 1-4 4a1 1 0 0 1-.707-.293L12 10.414l-5.293 5.293A1 1 0 0 1 6 16a4 4 0 0 1-4-4m9 9c-.488 0-.971-.097-1.421-.284a3.4 3.4 0 0 1-1.116-.732c-.327-.327-.577-.732-.655-1.193a1.71 1.71 0 0 1 .485-1.498l1-1a3.83 3.83 0 0 1 5.414 0l1 1c.394.394.578.947.485 1.498c-.078.461-.328.866-.655 1.193a3.4 3.4 0 0 1-1.116.732c-.45.187-.933.284-1.421.284Z");
}
</style><path class="mk89pkbev"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:airplay-fill-round"} {...others} />);
}

export default Component;
