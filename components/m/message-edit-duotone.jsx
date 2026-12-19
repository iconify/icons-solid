import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/vx2-p1bjy.css';
import '../../css/t/tpg3yjb5n.css';
import '../../css/w/wcom18j_x.css';
import '../../css/e/e5zzp3bbe.css';
import '../../css/p/pkegixqou.css';
import '../../css/j/jq0ive4es.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="vx2-p1bjy"/><path class="tpg3yjb5n"/><path class="wcom18j_x"/></g><path class="e5zzp3bbe"/><path class="pkegixqou"/><path class="jq0ive4es"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-edit-duotone"} {...others} />);
}

export default Component;
