import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uwx98z57t.css';
import '../../css/s/sh6xgxfwm.css';
import '../../css/t/tm7vzzu-q.css';
import '../../css/v/vxghgqbog.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uwx98z57t"/><path class="sh6xgxfwm"/><path class="tm7vzzu-q"/><path class="vxghgqbog"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:trush-square-broken"} {...others} />);
}

export default Component;
