import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/d/dcwbtvbrj.css';
import '../../css/t/tbee64bkn.css';
import '../../css/q/qcnnpn12j.css';
import '../../css/w/w_73e--0u.css';
import '../../css/h/hmzgd_aeu.css';
import '../../css/y/y0l-tvb_c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="dcwbtvbrj"/><path class="tbee64bkn wm-shine"/><path class="qcnnpn12j wm-k"/><path class="w_73e--0u wm-k"/><path class="hmzgd_aeu wm-s"/><path class="wm-s y0l-tvb_c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:mistletoe"} {...others} />);
}

export default Component;
