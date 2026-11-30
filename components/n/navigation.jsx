import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zdb9plbcw.css';
import '../../css/a/aai0ctg2u.css';
import '../../css/h/hjmjuubtj.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVG2KIbe7oB" clipPathUnits="userSpaceOnUse"><path class="zdb9plbcw"/></clipPath></defs><path class="aai0ctg2u"/><g clip-path="url(#SVG2KIbe7oB)"><path class="hjmjuubtj"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:navigation"} {...others} />);
}

export default Component;
