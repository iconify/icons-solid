import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gak_orf9g.css';
import '../../css/w/wvshffb1c.css';
import '../../css/q/qinp7gpoh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="gak_orf9g"/><path class="wvshffb1c"/><path class="qinp7gpoh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:snail"} {...others} />);
}

export default Component;
