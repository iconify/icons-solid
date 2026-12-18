import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r3rx3kbna.css';
import '../../css/q/qqotnib2r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r3rx3kbna"/><path class="qqotnib2r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:pie-chart-2"} {...others} />);
}

export default Component;
