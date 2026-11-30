import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t38k7ac-u.css';
import '../../css/e/e5bxljbsz.css';
import '../../css/r/rdvty1bjf.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="t38k7ac-u"/><path class="e5bxljbsz"/><path class="rdvty1bjf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:igloo"} {...others} />);
}

export default Component;
