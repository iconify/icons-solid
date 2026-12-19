import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/ayxt_6bkf.css';
import '../../css/j/jo1i-vb5s.css';
import '../../css/f/fmf6yybho.css';
import '../../css/v/vk12t4b2n.css';
import '../../css/a/ac_2_6v8e.css';
import '../../css/k/khtx4tb9z.css';
import '../../css/n/nd2yusbvf.css';
import '../../css/w/w-9jiebif.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ayxt_6bkf"/><path class="jo1i-vb5s"/><path class="fmf6yybho"/></g><path class="vk12t4b2n"/><path class="ac_2_6v8e"/><path class="khtx4tb9z"/><path class="nd2yusbvf"/><path class="w-9jiebif"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:crop-duotone"} {...others} />);
}

export default Component;
