import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/v/v3pj_dbpr.css';
import '../../css/k/kg41cabng.css';
import '../../css/w/wzf7_hbye.css';
import '../../css/a/ap9c74bth.css';
import '../../css/t/t9mrukbpn.css';
import '../../css/g/g4jl-u_xd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="v3pj_dbpr wm-shadow"/><path class="kg41cabng"/><path class="wzf7_hbye"/><path class="ap9c74bth"/><path class="t9mrukbpn wm-shine"/><path class="g4jl-u_xd wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:wallet-minimal"} {...others} />);
}

export default Component;
