import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m5ltyogum.css';
import '../../css/m/mhd8bbcpk.css';
import '../../css/z/zh-j8upro.css';
import '../../css/k/ktghfzbgf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="m5ltyogum"/><path class="mhd8bbcpk"/><path class="zh-j8upro"/><path class="ktghfzbgf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:hotel"} {...others} />);
}

export default Component;
