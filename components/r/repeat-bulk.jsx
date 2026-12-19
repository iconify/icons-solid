import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/omuwbsekl.css';
import '../../css/z/zlvnzjjij.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="omuwbsekl"/><path class="zlvnzjjij"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:repeat-bulk"} {...others} />);
}

export default Component;
