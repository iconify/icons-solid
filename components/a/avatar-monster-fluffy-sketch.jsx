import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/e/e282uuxui.css';
import '../../css/v/vk86y5pxk.css';
import '../../css/k/komqgq6oy.css';
import '../../css/u/uqow6-bbe.css';
import '../../css/x/xpns48clx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="e282uuxui wm-k"/><path class="vk86y5pxk wm-k"/><path class="komqgq6oy wm-a"/><path class="uqow6-bbe wm-a"/><path class="wm-s xpns48clx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:avatar-monster-fluffy-sketch"} {...others} />);
}

export default Component;
