import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/qc9xxqb_a.css';
import '../../css/v/v0er-xbvb.css';
import '../../css/y/yxdl_tbvm.css';
import '../../css/n/nqgun_bwu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="qc9xxqb_a wm-k"/><path class="v0er-xbvb wm-a"/><path class="yxdl_tbvm"/><path class="nqgun_bwu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:calendar-cog"} {...others} />);
}

export default Component;
