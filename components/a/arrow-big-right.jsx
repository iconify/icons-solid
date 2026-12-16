import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/o/ox9h5rb2q.css';
import '../../css/d/dfrhg7b3q.css';
import '../../css/t/tq4515rqt.css';
import '../../css/g/g_wbvpb2a.css';
import '../../css/k/k6e5x3b5i.css';
import '../../css/h/hx71cnbdn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="ox9h5rb2q wm-shadow"/><path class="dfrhg7b3q"/><path class="tq4515rqt"/><path class="g_wbvpb2a"/><path class="k6e5x3b5i wm-shine"/><path class="hx71cnbdn wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:arrow-big-right"} {...others} />);
}

export default Component;
