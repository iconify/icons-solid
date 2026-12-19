import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/nxyig10vf.css';
import '../../css/j/jv8822byf.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="nxyig10vf"/><path class="jv8822byf"/><path class="ey-iqibqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:litecoin-ltc"} {...others} />);
}

export default Component;
