import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e1cdj1bcf.css';
import '../../css/i/i52hpsbpi.css';
import '../../css/f/fciizoafa.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGrN1bCd0u" clipPathUnits="userSpaceOnUse"><path class="e1cdj1bcf"/></clipPath></defs><path class="i52hpsbpi"/><g clip-path="url(#SVGrN1bCd0u)"><path class="fciizoafa"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:mountain"} {...others} />);
}

export default Component;
