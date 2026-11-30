import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/lgh2qt3fc.css';
import '../../css/d/dp2n2h54f.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="lgh2qt3fc"/><path class="dp2n2h54f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:heart-pulse"} {...others} />);
}

export default Component;
