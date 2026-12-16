import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/p/p9nkdvb-z.css';
import '../../css/a/a5sjycc9u.css';
import '../../css/k/kw3gfbb5w.css';
import '../../css/i/i67jxkbgq.css';
import '../../css/h/hj_thxpeg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="p9nkdvb-z"/><path class="a5sjycc9u wm-k"/><path class="kw3gfbb5w wm-a"/><path class="i67jxkbgq wm-k"/><path class="hj_thxpeg wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:castle-sketch"} {...others} />);
}

export default Component;
