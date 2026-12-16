import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q7teuhvtv.css';
import '../../css/v/vdhlfy10h.css';
import '../../css/m/mz3quqh3j.css';
import '../../css/z/zc7fw4brn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="q7teuhvtv wm-k"/><path class="vdhlfy10h wm-k"/><path class="mz3quqh3j wm-a"/><path class="wm-k zc7fw4brn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:surfboard-duo"} {...others} />);
}

export default Component;
