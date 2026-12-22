import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/d/dy-bfeb1w.css';
import '../../css/w/wt6lc7bpx.css';
import '../../css/r/rtlurt06q.css';
import '../../css/r/r33xpnaiq.css';
import '../../css/u/uhkwb0bge.css';
import '../../css/z/zpm8ybcfz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="dy-bfeb1w"/><path class="wt6lc7bpx"/><path class="rtlurt06q"/><path class="r33xpnaiq"/><path class="uhkwb0bge"/><path class="zpm8ybcfz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:binary"} {...others} />);
}

export default Component;
