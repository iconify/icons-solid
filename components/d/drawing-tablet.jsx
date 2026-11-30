import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/tynygwbhs.css';
import '../../css/w/wx2k-rbse.css';
import '../../css/p/p2w5t5b4z.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="tynygwbhs"/><path class="wx2k-rbse"/><path class="p2w5t5b4z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:drawing-tablet"} {...others} />);
}

export default Component;
