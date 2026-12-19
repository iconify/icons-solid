import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h4m2u_b5u.css';
import '../../css/v/v3rbmqb6i.css';
import '../../css/o/onbg27h9p.css';
import '../../css/d/doqmoib-i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="h4m2u_b5u"/><path class="v3rbmqb6i"/><path class="onbg27h9p"/><path class="doqmoib-i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bill-bulk"} {...others} />);
}

export default Component;
