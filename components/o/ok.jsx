import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/k/k-s4jrdlq.css';
import '../../css/x/xyx77kf_y.css';
import '../../css/o/ouag2pbbo.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="k-s4jrdlq"/><path class="xyx77kf_y"/><path class="ouag2pbbo"/><path class="ey-iqibqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ok"} {...others} />);
}

export default Component;
