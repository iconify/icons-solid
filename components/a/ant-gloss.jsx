import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tofnps3ai.css';
import '../../css/f/fvugqgioi.css';
import '../../css/d/d6306ccpm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="tofnps3ai wm-k"/><path class="fvugqgioi wm-k"/><path class="d6306ccpm wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:ant-gloss"} {...others} />);
}

export default Component;
