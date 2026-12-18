import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e7vdw55sl.css';
import '../../css/d/ddmak5yva.css';
import '../../css/d/dx2icrbjj.css';
import '../../css/r/ry-5n3ejx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e7vdw55sl"/><path class="ddmak5yva"/><path class="dx2icrbjj"/><path class="ry-5n3ejx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:receipt-list"} {...others} />);
}

export default Component;
