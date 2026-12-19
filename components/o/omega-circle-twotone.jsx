import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/f/fqvql9bmc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ey-iqibqg"/><path class="fqvql9bmc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:omega-circle-twotone"} {...others} />);
}

export default Component;
