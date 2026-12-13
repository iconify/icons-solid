import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dn6y07byt.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tleg9t2qn.css';
import '../../css/w/w1lipvddg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="dn6y07byt secondary"/><g class="dt0cm9dhy primary"><path class="tleg9t2qn"/><path class="w1lipvddg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:gitlab-duo"} {...others} />);
}

export default Component;
