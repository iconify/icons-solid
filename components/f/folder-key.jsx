import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/dbpoavb_h.css';
import '../../css/t/tlio17e4l.css';
import '../../css/l/lc2kuk8gg.css';
import '../../css/s/sdp8dlber.css';
import '../../css/q/q_pmabbts.css';
import '../../css/u/uowgzc9ux.css';
import '../../css/z/zof1ehbrm.css';
import '../../css/f/fra1dl_dq.css';
import '../../css/i/i3htnj7zv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="dbpoavb_h wm-shadow"/><path class="tlio17e4l wm-shadow"/><path class="lc2kuk8gg"/><path class="sdp8dlber"/><path class="q_pmabbts"/><path class="uowgzc9ux"/><path class="zof1ehbrm"/><path class="fra1dl_dq"/><path class="i3htnj7zv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:folder-key"} {...others} />);
}

export default Component;
