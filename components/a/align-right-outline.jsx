import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t85nqjbsk.css';
import '../../css/f/f5vhnk41o.css';
import '../../css/m/mmnw4xldq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="t85nqjbsk"/><path class="f5vhnk41o"/><path class="mmnw4xldq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:align-right-outline"} {...others} />);
}

export default Component;
