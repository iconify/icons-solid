import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/p/pkei23b-q.css';
import '../../css/j/jsxmgtpdt.css';
import '../../css/u/uixc7cfhg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="pkei23b-q"/><path class="jsxmgtpdt"/><path class="uixc7cfhg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:more-vertical"} {...others} />);
}

export default Component;
