import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/hr_8uac8e.css';
import '../../css/q/qshi8wbvv.css';
import '../../css/c/c7ass9but.css';
import '../../css/n/nks7ho0yk.css';
import '../../css/s/sgkay8oxt.css';
import '../../css/r/r51_-tz8q.css';
import '../../css/v/vy4d7oazz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="hr_8uac8e"/><path class="qshi8wbvv"/><path class="c7ass9but"/><path class="nks7ho0yk"/><path class="sgkay8oxt"/><path class="r51_-tz8q"/><path class="vy4d7oazz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-change-twotone"} {...others} />);
}

export default Component;
