import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/ghl3t9byh.css';
import '../../css/d/dc8r011fb.css';
import '../../css/d/dmlf-rbhg.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="ghl3t9byh"/><path transform="translate(-.664 -.664)scale(1.083)" class="dc8r011fb"/><path transform="translate(-.664 -.664)scale(1.083)" class="dmlf-rbhg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:strawberry"} {...others} />);
}

export default Component;
