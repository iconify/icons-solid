import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ya6a7tdys.css';
import '../../css/s/s-azzvb7v.css';
import '../../css/f/f5ugf2bpo.css';
import '../../css/h/hxlpexamk.css';
import '../../css/p/pjcc1nnez.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ya6a7tdys"/><path class="s-azzvb7v"/><path class="f5ugf2bpo"/><path class="hxlpexamk"/><path class="pjcc1nnez"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-square-broken"} {...others} />);
}

export default Component;
