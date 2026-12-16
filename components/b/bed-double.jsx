import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/dkbf5edoi.css';
import '../../css/s/sjkl6vbbf.css';
import '../../css/l/llq8iynja.css';
import '../../css/r/r4c-97bmh.css';
import '../../css/n/nv0u8pbhs.css';
import '../../css/h/holhzjrgv.css';
import '../../css/m/m-kfo-bic.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="dkbf5edoi wm-k"/><path class="sjkl6vbbf wm-deco"/><path class="llq8iynja wm-k"/><path class="r4c-97bmh wm-k"/><path class="nv0u8pbhs wm-shadow"/><path class="holhzjrgv wm-shine"/><path class="m-kfo-bic wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-valentine:bed-double"} {...others} />);
}

export default Component;
