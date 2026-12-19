import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qgg9dy9mi.css';
import '../../css/q/qjqa4kbms.css';
import '../../css/g/gqgjv8b1s.css';
import '../../css/x/xgbe5ycle.css';
import '../../css/t/t8s-emv0j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="qgg9dy9mi"/><path class="qjqa4kbms"/><path class="gqgjv8b1s"/><path class="xgbe5ycle"/><path class="t8s-emv0j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-notif-bulk"} {...others} />);
}

export default Component;
