import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/b/b-a5jcb8u.css';
import '../../css/k/k6_ltbvij.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="b-a5jcb8u"/><path class="k6_ltbvij"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:send-3"} {...others} />);
}

export default Component;
