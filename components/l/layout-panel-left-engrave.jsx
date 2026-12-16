import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/s/sv3srevqe.css';
import '../../css/i/ilpagibfj.css';
import '../../css/n/ni8sdxbqz.css';
import '../../css/g/g_4pykb_t.css';
import '../../css/g/gzwijwbmv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="sv3srevqe wm-k"/><path class="ilpagibfj wm-a"/><path class="ni8sdxbqz wm-shadow"/><path class="g_4pykb_t wm-k"/><path class="gzwijwbmv wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:layout-panel-left-engrave"} {...others} />);
}

export default Component;
