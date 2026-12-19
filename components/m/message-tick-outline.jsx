import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dg5pu0b3j.css';
import '../../css/w/w7aa2j4zb.css';
import '../../css/h/h8k1orxad.css';
import '../../css/l/ljtrztbdy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="dg5pu0b3j"/><path class="w7aa2j4zb"/><path class="h8k1orxad"/><path class="ljtrztbdy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-tick-outline"} {...others} />);
}

export default Component;
