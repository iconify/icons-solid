import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/qbpaiv9lr.css';
import '../../css/x/x17x2zbqk.css';
import '../../css/m/mjkjm1lyg.css';
import '../../css/q/q_9x-vbeu.css';
import '../../css/v/v3mvaeukh.css';
import '../../css/v/vzqnbjbdm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="qbpaiv9lr"/><path class="x17x2zbqk"/><path class="mjkjm1lyg"/><path class="q_9x-vbeu"/><path class="v3mvaeukh"/><path class="vzqnbjbdm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:building-2"} {...others} />);
}

export default Component;
