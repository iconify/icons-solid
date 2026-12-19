import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lst94q9qb.css';
import '../../css/j/jlikmjb9y.css';
import '../../css/m/ml7ptzxzz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="lst94q9qb"/><path class="jlikmjb9y"/><path class="ml7ptzxzz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:align-top-bold"} {...others} />);
}

export default Component;
