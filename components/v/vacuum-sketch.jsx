import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/k/kdtifgbaq.css';
import '../../css/x/xiopowbui.css';
import '../../css/z/zg83s_bku.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="kdtifgbaq wm-k"/><path class="wm-k xiopowbui"/><path class="wm-a zg83s_bku"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:vacuum-sketch"} {...others} />);
}

export default Component;
