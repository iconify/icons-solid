import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vbrll6dor.css';
import '../../css/u/uul5lobil.css';
import '../../css/z/zispgrbmf.css';
import '../../css/p/pcq9g-bhb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vbrll6dor"/><path class="uul5lobil"/><path class="zispgrbmf"/><path class="pcq9g-bhb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chart-4-twotone"} {...others} />);
}

export default Component;
