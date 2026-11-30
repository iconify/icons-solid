import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y3l35tb3y.css';
import '../../css/y/y1otbve5h.css';
import '../../css/f/f5cgn1bqz.css';
import '../../css/f/fwemd0bco.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="y3l35tb3y"/><path class="y1otbve5h"/><path class="f5cgn1bqz"/><path class="fwemd0bco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:cloud-snow"} {...others} />);
}

export default Component;
