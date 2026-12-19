import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/c79r64b3x.css';
import '../../css/a/a3r5lt62a.css';
import '../../css/e/ewydn_b4h.css';
import '../../css/i/i3nro56ck.css';
import '../../css/x/x9vgz1yna.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="c79r64b3x"/><path class="a3r5lt62a"/><path class="ewydn_b4h"/><path class="i3nro56ck"/><path class="x9vgz1yna"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ui8-twotone"} {...others} />);
}

export default Component;
