import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/f/fxr1y8xbn.css';
import '../../css/g/gklhx3bqs.css';
import '../../css/q/qwxet2bkz.css';
import '../../css/d/dpgj1bb7k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="fxr1y8xbn"/><g class="gklhx3bqs"><path class="qwxet2bkz"/><path class="dpgj1bb7k"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:volume-cross-twotone"} {...others} />);
}

export default Component;
