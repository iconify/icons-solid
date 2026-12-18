import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/o/oiwns_3xy.css';
import '../../css/k/kwwa0ybjw.css';
import '../../css/y/ylfq5e59h.css';
import '../../css/n/n1gw47fnj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="oiwns_3xy"/><path class="kwwa0ybjw"/><path class="ylfq5e59h"/><path class="n1gw47fnj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:euro-circle"} {...others} />);
}

export default Component;
