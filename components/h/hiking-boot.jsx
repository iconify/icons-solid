import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nru9ibb7p.css';
import '../../css/s/sctdzfslr.css';
import '../../css/k/kvlrt9bfy.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="nru9ibb7p"/><path class="sctdzfslr"/><path class="kvlrt9bfy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:hiking-boot"} {...others} />);
}

export default Component;
