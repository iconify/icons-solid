import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b_oy9obbq.css';
import '../../css/t/tsneqmcky.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b_oy9obbq"/><path class="tsneqmcky"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:planet-twotone"} {...others} />);
}

export default Component;
