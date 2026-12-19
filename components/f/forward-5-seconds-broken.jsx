import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e8xq3fwvy.css';
import '../../css/r/rniu5db_n.css';
import '../../css/r/r6qolx97c.css';
import '../../css/i/il0z-40xd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e8xq3fwvy"/><path class="rniu5db_n"/><path class="r6qolx97c"/><path class="il0z-40xd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:forward-5-seconds-broken"} {...others} />);
}

export default Component;
