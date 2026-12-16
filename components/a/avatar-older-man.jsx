import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l5eak3k2p.css';
import '../../css/w/wzcyt1bpo.css';
import '../../css/l/l7numyb9c.css';
import '../../css/v/vi4-tk14b.css';
import '../../css/y/y_0vx-1fk.css';
import '../../css/z/zrexv2bio.css';
import '../../css/l/l-7gsvbpx.css';
import '../../css/o/o4mmdtb9f.css';
import '../../css/d/d3ux64b6x.css';
import '../../css/o/obhb80ney.css';
import '../../css/u/uxigoqg6q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="l5eak3k2p"><path class="wm-shadow wzcyt1bpo"/><path class="l7numyb9c wm-shadow"/><path class="vi4-tk14b wm-k"/><path class="wm-k y_0vx-1fk"/><path class="wm-k zrexv2bio"/><path class="l-7gsvbpx wm-k"/><path class="o4mmdtb9f wm-shine"/><path class="d3ux64b6x wm-k"/><path class="obhb80ney wm-k"/><path class="uxigoqg6q wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:avatar-older-man"} {...others} />);
}

export default Component;
