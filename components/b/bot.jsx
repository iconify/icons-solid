import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/i/iow_4ybji.css';
import '../../css/v/vgxumkbnz.css';
import '../../css/c/clmp_5pwr.css';
import '../../css/c/ce0socbtj.css';
import '../../css/v/vuihedcnx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="iow_4ybji"/><path class="vgxumkbnz"/><path class="clmp_5pwr wm-shine"/><path class="ce0socbtj wm-k"/><path class="vuihedcnx wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:bot"} {...others} />);
}

export default Component;
