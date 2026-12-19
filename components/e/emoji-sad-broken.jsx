import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/swhxccbhb.css';
import '../../css/z/zjus2qp1d.css';
import '../../css/y/ynlkj3b5n.css';
import '../../css/k/k6dxt1baa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="swhxccbhb"/><path class="zjus2qp1d"/><path class="ynlkj3b5n"/><path class="k6dxt1baa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:emoji-sad-broken"} {...others} />);
}

export default Component;
