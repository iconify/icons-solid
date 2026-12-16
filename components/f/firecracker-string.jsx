import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/e/emexmjysq.css';
import '../../css/g/g2zfcsb0d.css';
import '../../css/b/bpkfu-gzy.css';
import '../../css/x/x6fkvib2k.css';
import '../../css/n/n7a2pbcvq.css';
import '../../css/k/kda-09njf.css';
import '../../css/z/zoa3wqxal.css';
import '../../css/v/v-2jeebfw.css';
import '../../css/m/mbdkgob2y.css';
import '../../css/i/ik1opzfuk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="emexmjysq wm-k"/><path class="g2zfcsb0d wm-k"/><path class="bpkfu-gzy wm-shine"/><path class="wm-k x6fkvib2k"/><path class="n7a2pbcvq wm-k"/><path class="kda-09njf wm-s"/><path class="wm-shine zoa3wqxal"/><path class="v-2jeebfw wm-s"/><path class="mbdkgob2y wm-s"/><path class="ik1opzfuk wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:firecracker-string"} {...others} />);
}

export default Component;
