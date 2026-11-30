import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/uzvndmb9v.css';
import '../../css/e/eflaqpsfg.css';
import '../../css/t/t3r5t_bvu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="uzvndmb9v"/><path class="eflaqpsfg"/><path class="t3r5t_bvu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:paintbrush"} {...others} />);
}

export default Component;
