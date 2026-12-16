import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/k/knwu_bb7f.css';
import '../../css/x/x7yxnxbrf.css';
import '../../css/a/a32px9bmy.css';
import '../../css/l/l9lv5_bcf.css';
import '../../css/f/fuqg5jnxz.css';
import '../../css/h/h5gq_ebyl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="knwu_bb7f wm-k"/><path class="wm-a x7yxnxbrf"/><path class="a32px9bmy wm-shadow"/><path class="l9lv5_bcf wm-k"/><path class="fuqg5jnxz wm-a"/><path class="h5gq_ebyl wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:file-scan-engrave"} {...others} />);
}

export default Component;
