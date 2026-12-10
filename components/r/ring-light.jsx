import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jsgju41wa.css';
import '../../css/g/gm4-9d74a.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="jsgju41wa"/><path class="gm4-9d74a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:ring-light"} {...others} />);
}

export default Component;
