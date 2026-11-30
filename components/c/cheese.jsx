import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/ub36hfbpl.css';
import '../../css/k/k2dtfkbeq.css';
import '../../css/v/vc5fp_btd.css';
import '../../css/r/rdwd30q_d.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGboWdxcwy" clipPathUnits="userSpaceOnUse"><path class="ub36hfbpl"/></clipPath></defs><path class="k2dtfkbeq"/><g clip-path="url(#SVGboWdxcwy)"><path class="vc5fp_btd"/></g><path class="rdwd30q_d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:cheese"} {...others} />);
}

export default Component;
