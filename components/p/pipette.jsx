import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/r/r_3m8gyue.css';
import '../../css/j/je9zxcb0s.css';
import '../../css/s/sb983mblk.css';
import '../../css/u/u5hl7sb2r.css';
import '../../css/m/mkxt1ktfx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="r_3m8gyue"/><path class="je9zxcb0s wm-shine"/><path class="sb983mblk wm-k"/><path class="u5hl7sb2r wm-a"/><path class="mkxt1ktfx wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:pipette"} {...others} />);
}

export default Component;
