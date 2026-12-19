import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qh2b_gb2t.css';
import '../../css/o/oqt1sfkbl.css';
import '../../css/p/pyi656bho.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="qh2b_gb2t"/><path class="oqt1sfkbl"/><path class="pyi656bho"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:edit-2-bold"} {...others} />);
}

export default Component;
