import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/l/lzstw_b-r.css';
import '../../css/p/pg73xexdm.css';
import '../../css/c/cu1-3kb0k.css';
import '../../css/w/wx4ez4j3t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="lzstw_b-r"/><path class="pg73xexdm"/><path class="cu1-3kb0k"/><path class="wx4ez4j3t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:bell-ring-2"} {...others} />);
}

export default Component;
