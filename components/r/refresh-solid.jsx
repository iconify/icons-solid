import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/p5r1n0bod.css';
import '../../css/r/r3r9__2ed.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="p5r1n0bod"/><path class="r3r9__2ed"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:refresh-solid"} {...others} />);
}

export default Component;
