import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/z677yybhb.css';
import '../../css/i/ig7-9g36m.css';
import '../../css/s/sgh64ccko.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="z677yybhb"/><path class="ig7-9g36m"/><path class="sgh64ccko"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:octagon-alert"} {...others} />);
}

export default Component;
