import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hbxn_6r1b.css';
import '../../css/x/xep2b_bfq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hbxn_6r1b"/><path class="xep2b_bfq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-u-left-turn-down"} {...others} />);
}

export default Component;
