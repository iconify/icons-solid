import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/f/f-xsaobnz.css';
import '../../css/p/pc4mt5rqu.css';
import '../../css/h/h5e37kbbs.css';
import '../../css/u/u4dum591a.css';
import '../../css/y/yj-6q6bnz.css';
import '../../css/l/lscdzqb-n.css';
import '../../css/n/nn7rqpb2r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="f-xsaobnz wm-shadow"/><path class="pc4mt5rqu"/><path class="h5e37kbbs"/><path class="u4dum591a"/><path class="wm-s yj-6q6bnz"/><path class="lscdzqb-n wm-s"/><path class="nn7rqpb2r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:monitor-play"} {...others} />);
}

export default Component;
