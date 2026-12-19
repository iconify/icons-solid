import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j8odrccoj.css';
import '../../css/g/gpsdhhlmx.css';
import '../../css/o/ot_x5mben.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="j8odrccoj"/><path class="gpsdhhlmx"/><path class="ot_x5mben"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:security-user-broken"} {...others} />);
}

export default Component;
