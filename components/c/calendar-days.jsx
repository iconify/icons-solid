import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/eozz8yb6f.css';
import '../../css/w/wy_vpedxn.css';
import '../../css/t/tm4rbwbkp.css';
import '../../css/m/mmdd8pgjg.css';
import '../../css/v/v24hdjbyi.css';
import '../../css/m/my489ebah.css';
import '../../css/d/d78jit-ts.css';
import '../../css/i/ial32bccb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="eozz8yb6f"/><path class="wy_vpedxn"/><path class="tm4rbwbkp"/><path class="mmdd8pgjg"/><path class="v24hdjbyi"/><path class="my489ebah"/><path class="d78jit-ts"/><path class="ial32bccb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:calendar-days"} {...others} />);
}

export default Component;
