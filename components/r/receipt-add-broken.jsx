import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zggie-bju.css';
import '../../css/w/w-8ev8b8g.css';
import '../../css/y/yffbv8b8s.css';
import '../../css/r/rd4gb0y1p.css';
import '../../css/a/am3_w7nvp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zggie-bju"/><path class="w-8ev8b8g"/><path class="yffbv8b8s"/><path class="rd4gb0y1p"/><path class="am3_w7nvp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-add-broken"} {...others} />);
}

export default Component;
