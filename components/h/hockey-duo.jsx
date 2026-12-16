import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kjv363bxm.css';
import '../../css/h/h6w0pn-aw.css';
import '../../css/n/norh3vttk.css';
import '../../css/r/rwka16bzg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="kjv363bxm wm-k"/><path class="h6w0pn-aw wm-a"/><path class="norh3vttk wm-k"/><path class="rwka16bzg wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hockey-duo"} {...others} />);
}

export default Component;
