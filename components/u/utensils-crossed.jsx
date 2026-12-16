import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/r/r057qrbei.css';
import '../../css/y/ybw72_y1v.css';
import '../../css/f/f9_2wdhyb.css';
import '../../css/a/a8rmo9cgv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="r057qrbei wm-shadow"/><path class="wm-shadow ybw72_y1v"/><path class="f9_2wdhyb"/><path class="a8rmo9cgv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:utensils-crossed"} {...others} />);
}

export default Component;
