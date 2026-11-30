import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/b264-bbmi.css';
import '../../css/b/b3d3lnb6q.css';
import '../../css/h/hig1ljbsf.css';
import '../../css/e/ef8pjjv1k.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="b264-bbmi"/><path class="b3d3lnb6q"/><path class="hig1ljbsf"/><path class="ef8pjjv1k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:phone-vibrate"} {...others} />);
}

export default Component;
