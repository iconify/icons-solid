import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/v/vpclkub6d.css';
import '../../css/w/wf7sijb0y.css';
import '../../css/w/ww97mxbjx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="vpclkub6d"/><path class="wf7sijb0y"/><path class="ww97mxbjx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"hugeicons:mail-minus-01"} {...others} />);
}

export default Component;
