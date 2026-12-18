import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/x/x_o_etb9o.css';
import '../../css/b/bfp35wbdt.css';
import '../../css/c/cq39_bcyo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="x_o_etb9o"/><path class="bfp35wbdt"/><path class="cq39_bcyo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:battery-charging"} {...others} />);
}

export default Component;
