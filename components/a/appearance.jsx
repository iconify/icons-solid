import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/f0tetobzf.css';
import '../../css/h/h9qe0ib-l.css';
import '../../css/z/z-g90cbyp.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVG31LYHbWc" clipPathUnits="userSpaceOnUse"><path class="f0tetobzf"/></clipPath></defs><path class="h9qe0ib-l"/><g clip-path="url(#SVG31LYHbWc)"><path class="z-g90cbyp"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:appearance"} {...others} />);
}

export default Component;
