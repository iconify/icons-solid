import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/s/s3h_imbel.css';
import '../../css/f/f-pwp4bia.css';
import '../../css/p/panxnebxp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="s3h_imbel"/><path class="f-pwp4bia"/><path class="panxnebxp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bluetooth-2"} {...others} />);
}

export default Component;
