import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/z677yybhb.css';
import '../../css/f/f7gixw3hr.css';
import '../../css/v/v6ups2b_y.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="z677yybhb"/><path class="f7gixw3hr"/><path class="v6ups2b_y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:octagon-x"} {...others} />);
}

export default Component;
