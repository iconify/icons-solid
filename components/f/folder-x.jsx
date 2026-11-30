import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/ni34s9b2e.css';
import '../../css/w/wycl8hl0a.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="ni34s9b2e"/><path class="wycl8hl0a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:folder-x"} {...others} />);
}

export default Component;
