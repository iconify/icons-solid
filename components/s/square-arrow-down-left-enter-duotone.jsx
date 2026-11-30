import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xx14ddcou.css';
import '../../css/w/wuiuqcb-u.css';
import '../../css/v/vdtn3ubxv.css';
import '../../css/v/v75cyxw8w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="xx14ddcou"/><path class="wuiuqcb-u"/><path class="vdtn3ubxv"/><path class="v75cyxw8w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-arrow-down-left-enter-duotone"} {...others} />);
}

export default Component;
