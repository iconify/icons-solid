import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e6bi-eb6z.css';
import '../../css/e/e63yjlb8o.css';
import '../../css/e/eeyrxsg8x.css';
import '../../css/t/tocdsrivu.css';
import '../../css/c/cf1lf7bwl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="e6bi-eb6z"/><path class="e63yjlb8o"/><path class="eeyrxsg8x"/><path class="tocdsrivu"/><path class="cf1lf7bwl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:circuit-board"} {...others} />);
}

export default Component;
