import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dm2mr_bpw.css';
import '../../css/r/rh9_mpb3r.css';
import '../../css/m/m-j9a-dpc.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dm2mr_bpw"/><path class="rh9_mpb3r"/><path class="m-j9a-dpc"/><path class="qkllh3m2d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wifi-square-twotone"} {...others} />);
}

export default Component;
