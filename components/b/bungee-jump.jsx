import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rqq77ccwj.css';
import '../../css/m/mdv4jjoyr.css';
import '../../css/e/e9xcg5b1n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="rqq77ccwj"/><path class="mdv4jjoyr"/><line x1="4" x2="20" y1="3" y2="3"/><path class="e9xcg5b1n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bungee-jump"} {...others} />);
}

export default Component;
