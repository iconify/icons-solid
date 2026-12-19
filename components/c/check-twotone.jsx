import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gc487zblb.css';
import '../../css/x/xkv5q21rc.css';
import '../../css/o/om4lnzbpu.css';
import '../../css/v/vhpr2g-oj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gc487zblb"/><path class="xkv5q21rc"/><path class="om4lnzbpu"/><path class="vhpr2g-oj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:check-twotone"} {...others} />);
}

export default Component;
