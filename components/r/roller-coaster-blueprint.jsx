import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/s/sx2o51k2m.css';
import '../../css/d/dt-dc1j3v.css';
import '../../css/t/t76fdncyf.css';
import '../../css/e/eukjh6xip.css';
import '../../css/r/r6eeb6rfe.css';
import '../../css/k/k4rbh6bty.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="sx2o51k2m wm-deco"/><path class="dt-dc1j3v wm-deco"/><path class="t76fdncyf wm-k"/><circle class="eukjh6xip wm-k"/><path class="r6eeb6rfe wm-k"/><path class="k4rbh6bty wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:roller-coaster-blueprint"} {...others} />);
}

export default Component;
