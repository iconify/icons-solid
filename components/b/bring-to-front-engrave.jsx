import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/m/mg596pbmj.css';
import '../../css/x/xye2tmthy.css';
import '../../css/s/svmuqybkv.css';
import '../../css/a/aryg9kbyv.css';
import '../../css/m/mhpdqyxhf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="mg596pbmj wm-k"/><path class="wm-a xye2tmthy"/><path class="svmuqybkv wm-shadow"/><path class="aryg9kbyv wm-k"/><path class="mhpdqyxhf wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:bring-to-front-engrave"} {...others} />);
}

export default Component;
