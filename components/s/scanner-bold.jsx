import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s6crag3mj.css';
import '../../css/r/r4t5wml5h.css';
import '../../css/s/sg-x31bdb.css';
import '../../css/j/jqqrtizuz.css';
import '../../css/x/xycxtig6c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="s6crag3mj"/><path class="r4t5wml5h"/><path class="sg-x31bdb"/><path class="jqqrtizuz"/><path class="xycxtig6c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:scanner-bold"} {...others} />);
}

export default Component;
