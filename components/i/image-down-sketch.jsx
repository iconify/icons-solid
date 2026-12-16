import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/j/jn2vspb3q.css';
import '../../css/m/m67yhvs0t.css';
import '../../css/l/l5v5njbzx.css';
import '../../css/v/v_ofkwwdw.css';
import '../../css/u/uablfeq_c.css';
import '../../css/c/cix7ki41z.css';
import '../../css/q/qbn0fnz3u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="jn2vspb3q"/><path class="m67yhvs0t wm-k"/><path class="l5v5njbzx wm-a"/><path class="v_ofkwwdw wm-s"/><path class="uablfeq_c wm-k"/><path class="cix7ki41z wm-a"/><path class="qbn0fnz3u wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:image-down-sketch"} {...others} />);
}

export default Component;
