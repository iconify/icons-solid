import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fku3ywbry.css';
import '../../css/x/xh_05fbni.css';
import '../../css/m/mb2g1pauv.css';
import '../../css/x/x4cifiayq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="fku3ywbry"/><path class="xh_05fbni"/><path class="mb2g1pauv"/><path class="x4cifiayq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:atom-bold"} {...others} />);
}

export default Component;
