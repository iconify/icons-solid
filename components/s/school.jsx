import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/a/arf2kebby.css';
import '../../css/e/e5w_7m3ak.css';
import '../../css/h/hf3t_xeik.css';
import '../../css/i/i9g3-vb8n.css';
import '../../css/n/nqi5hbbra.css';
import '../../css/r/rhkenrh4t.css';
import '../../css/g/gwmze6zzd.css';
import '../../css/y/yd0pa2bdu.css';
import '../../css/l/lky6d1b9i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="arf2kebby"/><path class="e5w_7m3ak"/><path class="hf3t_xeik"/><path class="i9g3-vb8n wm-shine"/><path class="nqi5hbbra wm-k"/><path class="rhkenrh4t wm-a"/><path class="gwmze6zzd"/><path class="yd0pa2bdu"/><path class="lky6d1b9i wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:school"} {...others} />);
}

export default Component;
