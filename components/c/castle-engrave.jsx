import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/yih7_bqrf.css';
import '../../css/e/e2dwpwb5f.css';
import '../../css/n/nfcq-9bxl.css';
import '../../css/b/bymrjbwvt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="yih7_bqrf"/><path class="e2dwpwb5f wm-shadow"/><path class="nfcq-9bxl"/><path class="bymrjbwvt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:castle-engrave"} {...others} />);
}

export default Component;
