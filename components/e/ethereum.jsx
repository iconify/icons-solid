import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zbi87db8d.css';
import '../../css/v/v27u8-bof.css';
import '../../css/m/m-zc_yb2n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zbi87db8d"/><path class="v27u8-bof"/><path class="m-zc_yb2n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:ethereum"} {...others} />);
}

export default Component;
