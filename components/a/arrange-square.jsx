import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/o/orf6rcbgm.css';
import '../../css/x/xoz3ifx3s.css';
import '../../css/o/oh3bfxbot.css';
import '../../css/v/vp_rcsbfv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qkllh3m2d"/><path class="orf6rcbgm"/><path class="xoz3ifx3s"/><path class="oh3bfxbot"/><path class="vp_rcsbfv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrange-square"} {...others} />);
}

export default Component;
