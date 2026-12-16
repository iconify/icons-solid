import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/n/nkyhwdbaf.css';
import '../../css/s/s_3q3bbsd.css';
import '../../css/m/m7uj31ceu.css';
import '../../css/q/qbtj2i--l.css';
import '../../css/z/zzf_sebga.css';
import '../../css/h/h7ipgubez.css';
import '../../css/a/aw8tt763o.css';
import '../../css/h/h6jzv9d1e.css';
import '../../css/d/dzhsyebpy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="nkyhwdbaf"/><path class="s_3q3bbsd wm-s"/><path class="m7uj31ceu"/><path class="qbtj2i--l wm-shine"/><path class="wm-k zzf_sebga"/><path class="h7ipgubez wm-s"/><path class="aw8tt763o"/><path class="h6jzv9d1e"/><path class="dzhsyebpy wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:folder-pen"} {...others} />);
}

export default Component;
