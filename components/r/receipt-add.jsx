import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zggie-bju.css';
import '../../css/u/uqw1925ea.css';
import '../../css/i/iq8o3jbrz.css';
import '../../css/r/rd4gb0y1p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zggie-bju"/><path class="uqw1925ea"/><path class="iq8o3jbrz"/><path class="rd4gb0y1p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-add"} {...others} />);
}

export default Component;
