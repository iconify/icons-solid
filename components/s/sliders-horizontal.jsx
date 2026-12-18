import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l-agvpbid.css';
import '../../css/g/g0upyabvo.css';
import '../../css/s/swtbzgn-s.css';
import '../../css/m/mh7tp7b2m.css';
import '../../css/r/ra42robnu.css';
import '../../css/p/p3kd6bdkf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l-agvpbid"/><path class="g0upyabvo"/><path class="swtbzgn-s"/><path class="mh7tp7b2m"/><path class="ra42robnu"/><path class="p3kd6bdkf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:sliders-horizontal"} {...others} />);
}

export default Component;
