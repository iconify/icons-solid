import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/ll4na7bwl.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/thgewmjtq.css';
import '../../css/t/ttcty6ibk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ll4na7bwl secondary"/><g class="dt0cm9dhy primary"><path class="thgewmjtq"/><path class="ttcty6ibk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:mistral-duo"} {...others} />);
}

export default Component;
