import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cl0_woxrl.css';
import '../../css/x/xofnc5lji.css';
import '../../css/n/nyun03hrh.css';
import '../../css/u/uolhwebdy.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGHf0R5cWP" clipPathUnits="userSpaceOnUse"><path class="cl0_woxrl"/></clipPath></defs><path class="xofnc5lji"/><g clip-path="url(#SVGHf0R5cWP)"><path class="nyun03hrh"/></g><path class="uolhwebdy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:submarine"} {...others} />);
}

export default Component;
