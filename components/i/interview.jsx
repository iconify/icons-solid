import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sfl1eqb2k.css';
import '../../css/f/f-6vsgzky.css';
import '../../css/f/fe998p9ua.css';
import '../../css/n/nbentqcya.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="sfl1eqb2k"/><path class="f-6vsgzky"/><circle class="fe998p9ua"/><path class="nbentqcya"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:interview"} {...others} />);
}

export default Component;
