import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sgedvlbdm.css';
import '../../css/c/c3yyxnb-e.css';
import '../../css/u/uzkh7pbqk.css';
import '../../css/t/tvuw9nbyt.css';
import '../../css/w/w0ry2-c4f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="sgedvlbdm"/><path class="c3yyxnb-e"/><path class="uzkh7pbqk"/><path class="tvuw9nbyt"/><path class="w0ry2-c4f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:forklift"} {...others} />);
}

export default Component;
