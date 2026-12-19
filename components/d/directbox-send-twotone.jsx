import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/u/ui7qhmauz.css';
import '../../css/f/f3ht2mbis.css';
import '../../css/y/y-bm-6g9s.css';
import '../../css/o/oj8wl6b2y.css';
import '../../css/r/r2e5hdbzt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><g class="n52mgrb1s"><path class="ui7qhmauz"/><path class="f3ht2mbis"/></g><path class="y-bm-6g9s"/><path class="oj8wl6b2y"/><path class="r2e5hdbzt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:directbox-send-twotone"} {...others} />);
}

export default Component;
