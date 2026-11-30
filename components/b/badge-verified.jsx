import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rh_dhyboq.css';
import '../../css/j/jjeos_s8e.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="rh_dhyboq"/><path class="jjeos_s8e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:badge-verified"} {...others} />);
}

export default Component;
