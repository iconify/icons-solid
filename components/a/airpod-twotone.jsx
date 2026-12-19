import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qlt65bcoo.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/u/ujqt_6bvo.css';
import '../../css/i/itflw-ogv.css';
import '../../css/s/s90ihkd8r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qlt65bcoo"/><g class="n52mgrb1s"><path class="ujqt_6bvo"/><path class="itflw-ogv"/><path class="s90ihkd8r"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:airpod-twotone"} {...others} />);
}

export default Component;
