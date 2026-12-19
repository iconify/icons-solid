import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pglv0okqw.css';
import '../../css/f/f5ugf2bpo.css';
import '../../css/h/hxlpexamk.css';
import '../../css/p/pjcc1nnez.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pglv0okqw"/><path class="f5ugf2bpo"/><path class="hxlpexamk"/><path class="pjcc1nnez"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-square"} {...others} />);
}

export default Component;
