import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/exwrc0-ch.css';
import '../../css/u/uunkx19fu.css';
import '../../css/o/o7subdjsh.css';
import '../../css/v/vup682yip.css';
import '../../css/p/ps9d18bec.css';
import '../../css/u/uhqr0fpnq.css';
import '../../css/w/w5izwhbut.css';
import '../../css/k/kpx166ssd.css';
import '../../css/r/rje4c84wv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="exwrc0-ch"><path class="uunkx19fu wm-shadow"/><path class="o7subdjsh wm-shadow"/><path class="vup682yip wm-shadow"/><path class="ps9d18bec wm-k"/><path class="uhqr0fpnq wm-k"/><path class="w5izwhbut wm-k"/><path class="kpx166ssd wm-a"/><path class="rje4c84wv wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:brain-circuit"} {...others} />);
}

export default Component;
