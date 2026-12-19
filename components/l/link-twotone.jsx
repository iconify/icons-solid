import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k1acnobav.css';
import '../../css/v/vigp6fb8l.css';
import '../../css/b/bifa4kbol.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k1acnobav"/><path class="vigp6fb8l"/><path class="bifa4kbol"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:link-twotone"} {...others} />);
}

export default Component;
