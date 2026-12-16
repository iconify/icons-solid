import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zqo8tojrb.css';
import '../../css/r/r9v3nccek.css';
import '../../css/z/zp_oayopj.css';
import '../../css/x/xr3i9dbam.css';
import '../../css/u/unfaliblg.css';
import '../../css/i/ivjijzbms.css';
import '../../css/t/twdhrac6t.css';
import '../../css/v/ve5gpgbzd.css';
import '../../css/a/af-nyp-np.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wm-k zqo8tojrb"/><path class="r9v3nccek wm-a"/><path class="wm-deco zp_oayopj"/><path class="wm-k xr3i9dbam"/><path class="unfaliblg wm-k"/><path class="ivjijzbms wm-a"/><path class="twdhrac6t wm-shadow"/><path class="ve5gpgbzd wm-shine"/><path class="af-nyp-np wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-valentine:trumpet"} {...others} />);
}

export default Component;
