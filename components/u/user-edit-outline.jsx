import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nc72ohbfs.css';
import '../../css/j/ji4wr2_aw.css';
import '../../css/p/p743rdbzl.css';
import '../../css/q/q2j-tf2gh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="nc72ohbfs"/><path class="ji4wr2_aw"/><path class="p743rdbzl"/><path class="q2j-tf2gh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-edit-outline"} {...others} />);
}

export default Component;
