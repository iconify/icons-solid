import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/ynuwxc8ji.css';
import '../../css/j/j45dgmk_w.css';
import '../../css/f/fb9vmmbjs.css';
import '../../css/l/l50ixdlhy.css';
import '../../css/t/tcm0u8bps.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="ynuwxc8ji"/><path class="j45dgmk_w wm-k"/><path class="fb9vmmbjs wm-a"/><path class="l50ixdlhy wm-k"/><path class="tcm0u8bps wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:cake-slice-sketch"} {...others} />);
}

export default Component;
