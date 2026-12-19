import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/n2kdjwbmp.css';
import '../../css/k/kmylxprwg.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/i/i-96oub3y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="n2kdjwbmp"/><path class="kmylxprwg"/><path class="ey-iqibqg"/><path class="i-96oub3y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:code-circle-twotone"} {...others} />);
}

export default Component;
