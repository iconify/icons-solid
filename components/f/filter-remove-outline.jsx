import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v-jwun7qb.css';
import '../../css/r/rghgx3b9g.css';
import '../../css/f/f2ms26bck.css';
import '../../css/q/qacvd4yec.css';
import '../../css/u/ufmk769lt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="v-jwun7qb"/><path class="rghgx3b9g"/><path class="f2ms26bck"/><path class="qacvd4yec"/><path class="ufmk769lt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:filter-remove-outline"} {...others} />);
}

export default Component;
