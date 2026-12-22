import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/j/jyo3nwb7g.css';
import '../../css/y/yooj-wpei.css';
import '../../css/i/i5vehcjtu.css';
import '../../css/d/dy2_83b2j.css';
import '../../css/z/zfboznbja.css';
import '../../css/s/s5feobcqs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="jyo3nwb7g"/><path class="yooj-wpei"/><path class="i5vehcjtu"/><path class="dy2_83b2j"/><path class="zfboznbja"/><path class="s5feobcqs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:ticket-x"} {...others} />);
}

export default Component;
