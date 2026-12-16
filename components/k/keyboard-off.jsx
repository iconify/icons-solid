import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/r/rs-7_fbce.css';
import '../../css/x/xyl5yqlux.css';
import '../../css/q/q6s1srbar.css';
import '../../css/k/kr-6cpbhb.css';
import '../../css/q/qr4ochb5c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="rs-7_fbce"/><path class="wm-shine xyl5yqlux"/><path class="q6s1srbar wm-k"/><path class="kr-6cpbhb wm-a"/><path class="qr4ochb5c wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:keyboard-off"} {...others} />);
}

export default Component;
