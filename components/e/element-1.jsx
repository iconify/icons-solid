import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dfdznmv6n.css';
import '../../css/e/ezh3i34yg.css';
import '../../css/i/irbr_wb2n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dfdznmv6n"/><path class="ezh3i34yg"/><path class="irbr_wb2n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:element-1"} {...others} />);
}

export default Component;
