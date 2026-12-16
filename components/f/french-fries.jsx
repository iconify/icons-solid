import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/e/eg0tcxqwl.css';
import '../../css/w/wug3f6bvb.css';
import '../../css/m/mbcsmbbtw.css';
import '../../css/i/irs5cibsi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="eg0tcxqwl wm-shadow"/><path class="wm-shadow wug3f6bvb"/><path class="mbcsmbbtw"/><path class="irs5cibsi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:french-fries"} {...others} />);
}

export default Component;
