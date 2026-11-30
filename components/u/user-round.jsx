import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bsz47hp4w.css';
import '../../css/h/h9qe0ib-l.css';
import '../../css/q/qv5ieebug.css';
import '../../css/z/zy52e2d2y.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGe5rXre9B" clipPathUnits="userSpaceOnUse"><path class="bsz47hp4w"/></clipPath></defs><path class="h9qe0ib-l"/><path class="qv5ieebug"/><g clip-path="url(#SVGe5rXre9B)"><path class="zy52e2d2y"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:user-round"} {...others} />);
}

export default Component;
