import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kmo3rwyuy.css';
import '../../css/h/hoc2umb3d.css';
import '../../css/e/e5rfa2dof.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="kmo3rwyuy"/><path class="hoc2umb3d"/><path class="e5rfa2dof"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:level-outline"} {...others} />);
}

export default Component;
