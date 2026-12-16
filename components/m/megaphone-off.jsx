import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/n/n47rxhbmj.css';
import '../../css/j/jjq9-08cf.css';
import '../../css/f/f0fjbcc_c.css';
import '../../css/n/ntq1gpbek.css';
import '../../css/q/qr4ochb5c.css';
import '../../css/j/jal41mb3t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="n47rxhbmj"/><path class="jjq9-08cf wm-shine"/><path class="f0fjbcc_c wm-k"/><path class="ntq1gpbek wm-a"/><path class="qr4ochb5c wm-s"/><path class="jal41mb3t wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:megaphone-off"} {...others} />);
}

export default Component;
