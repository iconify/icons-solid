import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bsz47hp4w.css';
import '../../css/h/h9qe0ib-l.css';
import '../../css/y/yp-mffwxq.css';
import '../../css/u/uipw4ibsh.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGe5rXre9B" clipPathUnits="userSpaceOnUse"><path class="bsz47hp4w"/></clipPath></defs><path class="h9qe0ib-l"/><g clip-path="url(#SVGe5rXre9B)"><path class="yp-mffwxq"/></g><g clip-path="url(#SVGe5rXre9B)"><path class="uipw4ibsh"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:globe"} {...others} />);
}

export default Component;
