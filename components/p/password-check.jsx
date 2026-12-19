import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h_3p3v29z.css';
import '../../css/x/xkv5q21rc.css';
import '../../css/o/om4lnzbpu.css';
import '../../css/n/n0jikhb-f.css';
import '../../css/u/ulprnablt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h_3p3v29z"/><path class="xkv5q21rc"/><path class="om4lnzbpu"/><path class="n0jikhb-f"/><path class="ulprnablt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:password-check"} {...others} />);
}

export default Component;
