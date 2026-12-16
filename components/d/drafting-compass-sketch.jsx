import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/r/r5saqfbaq.css';
import '../../css/j/jdtmqhlpq.css';
import '../../css/w/w2u64abph.css';
import '../../css/z/zfbcmyb6h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="r5saqfbaq wm-k"/><path class="jdtmqhlpq wm-a"/><path class="w2u64abph wm-k"/><path class="wm-a zfbcmyb6h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:drafting-compass-sketch"} {...others} />);
}

export default Component;
