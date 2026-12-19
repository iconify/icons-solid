import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tmh02kbpa.css';
import '../../css/y/yto2c4hcm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tmh02kbpa"/><path class="yto2c4hcm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shapes-2-twotone"} {...others} />);
}

export default Component;
