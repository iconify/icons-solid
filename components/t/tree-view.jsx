import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/y/yz9jthq_j.css';
import '../../css/f/f1iv1kbdp.css';
import '../../css/h/h_fc7ii-c.css';
import '../../css/y/ybo-8bbyd.css';
import '../../css/p/pz37v_61a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="yz9jthq_j"/><path class="f1iv1kbdp"/><path class="h_fc7ii-c"/><path class="ybo-8bbyd"/><path class="pz37v_61a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:tree-view"} {...others} />);
}

export default Component;
