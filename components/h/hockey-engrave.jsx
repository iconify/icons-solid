import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/k/kjuv88-rd.css';
import '../../css/u/uagb_r4te.css';
import '../../css/g/gvt-v0b6e.css';
import '../../css/a/ai954uv2s.css';
import '../../css/k/ktup9cc7t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="kjuv88-rd wm-k"/><path class="uagb_r4te wm-a"/><path class="gvt-v0b6e wm-shadow"/><path class="ai954uv2s wm-k"/><path class="ktup9cc7t wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hockey-engrave"} {...others} />);
}

export default Component;
