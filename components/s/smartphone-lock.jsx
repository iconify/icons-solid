import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/x/x786vtbir.css';
import '../../css/n/n-rpymbvs.css';
import '../../css/z/zc3xjms2b.css';
import '../../css/r/rk30f3brf.css';
import '../../css/k/kr77gb0uy.css';
import '../../css/r/rjas32bmi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="wm-shadow x786vtbir"/><path class="n-rpymbvs"/><path class="zc3xjms2b"/><path class="rk30f3brf"/><path class="kr77gb0uy wm-shine"/><path class="rjas32bmi wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:smartphone-lock"} {...others} />);
}

export default Component;
