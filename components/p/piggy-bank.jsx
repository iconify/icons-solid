import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tbqm4aczc.css';
import '../../css/c/c45dejmnk.css';
import '../../css/l/ly83rrb4v.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="tbqm4aczc"/><path class="c45dejmnk"/><path class="ly83rrb4v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:piggy-bank"} {...others} />);
}

export default Component;
