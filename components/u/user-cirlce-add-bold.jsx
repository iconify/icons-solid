import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yq1ce8b4e.css';
import '../../css/l/lmv3d36zl.css';
import '../../css/r/rc68mxb0m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="yq1ce8b4e"/><path class="lmv3d36zl"/><path class="rc68mxb0m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-cirlce-add-bold"} {...others} />);
}

export default Component;
