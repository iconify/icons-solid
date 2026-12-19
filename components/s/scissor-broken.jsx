import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v_m1gz0xe.css';
import '../../css/l/lwbbgjbrd.css';
import '../../css/y/y-tpoebrc.css';
import '../../css/w/w7ni_rbnw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v_m1gz0xe"/><path class="lwbbgjbrd"/><path class="y-tpoebrc"/><path class="w7ni_rbnw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:scissor-broken"} {...others} />);
}

export default Component;
