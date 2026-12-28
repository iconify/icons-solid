import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/x/xcu91447e.css';
import '../../css/k/kqi_qwbgv.css';
import '../../css/c/cjq8ohbwz.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG2akm6cxd" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="xcu91447e"/></mask></defs><g mask="url(#SVG2akm6cxd)" transform="translate(-.664 -.664)scale(1.083)"><path class="kqi_qwbgv"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="cjq8ohbwz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:upload"} {...others} />);
}

export default Component;
