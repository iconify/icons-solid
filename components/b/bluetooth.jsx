import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/gowvn-b1r.css';
import '../../css/j/j1n_b7bmm.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="gowvn-b1r"/><path class="j1n_b7bmm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:bluetooth"} {...others} />);
}

export default Component;
