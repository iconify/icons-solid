import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/oivtx-b9j.css';
import '../../css/b/bn917nbie.css';
import '../../css/c/ctljtlb2r.css';
import '../../css/n/nw2qovbxr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="oivtx-b9j"/><path class="bn917nbie"/><path class="ctljtlb2r"/><path class="nw2qovbxr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ranking-support-like-question-bulk"} {...others} />);
}

export default Component;
