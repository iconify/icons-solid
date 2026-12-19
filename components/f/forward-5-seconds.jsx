import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e8xq3fwvy.css';
import '../../css/s/sm1rdbb1m.css';
import '../../css/i/il0z-40xd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e8xq3fwvy"/><path class="sm1rdbb1m"/><path class="il0z-40xd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:forward-5-seconds"} {...others} />);
}

export default Component;
