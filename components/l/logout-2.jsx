import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pvwol9bvc.css';
import '../../css/i/ifwzj7yms.css';
import '../../css/o/o8vvx-uyt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pvwol9bvc"/><path class="ifwzj7yms"/><path class="o8vvx-uyt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:logout-2"} {...others} />);
}

export default Component;
