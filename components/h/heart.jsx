import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/lgh2qt3fc.css';
import '../../css/c/c_nkhmb3h.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="lgh2qt3fc"/><path class="c_nkhmb3h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:heart"} {...others} />);
}

export default Component;
