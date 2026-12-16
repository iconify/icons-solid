import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/a/a2_8v8ezx.css';
import '../../css/c/ciaqfachk.css';
import '../../css/l/l-yjot51s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="a2_8v8ezx wm-k"/><path class="ciaqfachk wm-k"/><path class="l-yjot51s wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:scan-qr-code-sketch"} {...others} />);
}

export default Component;
