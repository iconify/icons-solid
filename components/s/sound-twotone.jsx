import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/te_0gvbfk.css';
import '../../css/y/y89fi9btc.css';
import '../../css/j/j36pyxb_s.css';
import '../../css/u/uygcmhbmp.css';
import '../../css/m/mj3m84pye.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="te_0gvbfk"/><path class="y89fi9btc"/><path class="j36pyxb_s"/><path class="uygcmhbmp"/><path class="mj3m84pye"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sound-twotone"} {...others} />);
}

export default Component;
