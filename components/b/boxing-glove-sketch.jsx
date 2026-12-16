import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/z/ziwcqc7vh.css';
import '../../css/x/xf3ue68dn.css';
import '../../css/x/x4fg8gu4x.css';
import '../../css/j/jqbjbyh7a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="ziwcqc7vh"/><path class="wm-k xf3ue68dn"/><path class="wm-k x4fg8gu4x"/><path class="jqbjbyh7a wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:boxing-glove-sketch"} {...others} />);
}

export default Component;
