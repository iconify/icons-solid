import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/e/e8z85fbbl.css';
import '../../css/y/ytf5vu8ku.css';
import '../../css/h/hpzzwhbfu.css';
import '../../css/s/sqh3c50mp.css';
import '../../css/s/sfryzzoev.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="e8z85fbbl wm-k"/><path class="wm-a ytf5vu8ku"/><path class="hpzzwhbfu wm-shadow"/><path class="sqh3c50mp wm-k"/><path class="sfryzzoev wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:wallet-minimal-engrave"} {...others} />);
}

export default Component;
