import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lk1y0mm4f.css';
import '../../css/f/fpx4zcb4y.css';
import '../../css/b/bjyvkbolj.css';
import '../../css/p/pxk8jdbsj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="lk1y0mm4f"/><path class="fpx4zcb4y"/><path class="bjyvkbolj"/><path class="pxk8jdbsj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:direct-send-outline"} {...others} />);
}

export default Component;
