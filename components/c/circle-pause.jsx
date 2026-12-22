import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/i/i2_fxjbdp.css';
import '../../css/z/zxayhbk6r.css';
import '../../css/l/l6_gdrbul.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="i2_fxjbdp"/><path class="zxayhbk6r"/><path class="l6_gdrbul"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:circle-pause"} {...others} />);
}

export default Component;
