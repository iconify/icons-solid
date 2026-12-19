import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e7zxtkycc.css';
import '../../css/r/rykw-9xrb.css';
import '../../css/s/s4f_cbbky.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="e7zxtkycc"/><path class="rykw-9xrb"/><path class="s4f_cbbky"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:filter-edit-outline"} {...others} />);
}

export default Component;
