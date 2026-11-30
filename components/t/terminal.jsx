import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/tynygwbhs.css';
import '../../css/s/sgdzwovrr.css';
import '../../css/z/zj65-7rkq.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="tynygwbhs"/><path class="sgdzwovrr"/><path class="zj65-7rkq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:terminal"} {...others} />);
}

export default Component;
