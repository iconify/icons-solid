import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/s/s60haswrd.css';
import '../../css/b/barcn-1xr.css';
import '../../css/q/q3lu8l38q.css';
import '../../css/k/kn6hg5b1w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="s60haswrd"/><path class="barcn-1xr wm-a"/><path class="q3lu8l38q wm-k"/><path class="kn6hg5b1w wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:wallet-minimal-sketch"} {...others} />);
}

export default Component;
