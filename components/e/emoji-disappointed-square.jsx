import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/w/wci5mnbaz.css';
import '../../css/m/mat6ibn8o.css';
import '../../css/y/ya147lbwz.css';
import '../../css/y/yl6o83_mn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="wci5mnbaz"/><path class="mat6ibn8o"/><path class="ya147lbwz"/><path class="yl6o83_mn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:emoji-disappointed-square"} {...others} />);
}

export default Component;
