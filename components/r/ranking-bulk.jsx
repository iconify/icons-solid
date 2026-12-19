import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vnzupigav.css';
import '../../css/y/ymrzqjbar.css';
import '../../css/p/p6c95tbxe.css';
import '../../css/o/o-r3v3b_f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="vnzupigav"/><path class="ymrzqjbar"/><path class="p6c95tbxe"/><path class="o-r3v3b_f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ranking-bulk"} {...others} />);
}

export default Component;
