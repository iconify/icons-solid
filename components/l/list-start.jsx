import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jkka-vwvt.css';
import '../../css/b/bv72su-ri.css';
import '../../css/m/m273tnxow.css';
import '../../css/m/mpodthx0n.css';
import '../../css/p/p_6q8xbkn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="jkka-vwvt"/><path class="bv72su-ri"/><path class="m273tnxow"/><path class="mpodthx0n"/><path class="p_6q8xbkn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:list-start"} {...others} />);
}

export default Component;
