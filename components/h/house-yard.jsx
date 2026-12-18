import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/p/pp3lscbpq.css';
import '../../css/t/tn-buackl.css';
import '../../css/w/wlqlz-1bd.css';
import '../../css/h/h7lrvl5im.css';
import '../../css/o/o-9esmbov.css';
import '../../css/j/j_jm-jbmq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="pp3lscbpq"/><path class="tn-buackl"/><path class="wlqlz-1bd"/><path class="h7lrvl5im"/><path class="o-9esmbov"/><path class="j_jm-jbmq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:house-yard"} {...others} />);
}

export default Component;
