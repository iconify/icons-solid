import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zkdeksfep.css';
import '../../css/p/pc7lu9bzt.css';
import '../../css/z/zxm3gfb5r.css';
import '../../css/j/jhwmw0s9d.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="zkdeksfep"/><path class="pc7lu9bzt"/><path class="zxm3gfb5r"/><path class="jhwmw0s9d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:keyboard"} {...others} />);
}

export default Component;
