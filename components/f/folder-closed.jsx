import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jpk-psbei.css';
import '../../css/l/l5op-walt.css';
import '../../css/s/sjy0o4opn.css';
import '../../css/v/vwskmlb7z.css';
import '../../css/h/h5-fy4zaj.css';
import '../../css/x/xcjgwbcgt.css';
import '../../css/d/djfrwhblq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="jpk-psbei wm-k"/><path class="l5op-walt wm-deco"/><path class="sjy0o4opn wm-k"/><path class="vwskmlb7z wm-shadow"/><path class="h5-fy4zaj wm-shine"/><path class="wm-shine xcjgwbcgt"/><path class="djfrwhblq wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-valentine:folder-closed"} {...others} />);
}

export default Component;
