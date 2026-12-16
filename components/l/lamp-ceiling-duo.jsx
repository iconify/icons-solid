import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m0ejx4bcs.css';
import '../../css/w/wi4ith0nd.css';
import '../../css/h/h6_bi0bnd.css';
import '../../css/s/stvxzvfvb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="m0ejx4bcs"/><path class="wi4ith0nd wm-a"/><path class="h6_bi0bnd wm-a"/><path class="stvxzvfvb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:lamp-ceiling-duo"} {...others} />);
}

export default Component;
