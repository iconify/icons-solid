import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/u/uljewhbdn.css';
import '../../css/h/hsyqkkihc.css';
import '../../css/y/yowp_hcep.css';
import '../../css/w/wk9iolq9j.css';
import '../../css/w/w49ngccqq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="uljewhbdn"/><path class="hsyqkkihc wm-k"/><path class="wm-a yowp_hcep"/><path class="wk9iolq9j wm-s"/><path class="w49ngccqq wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:watermelon"} {...others} />);
}

export default Component;
