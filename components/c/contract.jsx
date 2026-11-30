import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h3m9wnc9p.css';
import '../../css/g/g4vb9328x.css';
import '../../css/q/qwyk6tb3w.css';
import '../../css/y/ybpu7ygii.css';
import '../../css/b/b97cgachj.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGau4PjdVX" clipPathUnits="userSpaceOnUse"><path class="h3m9wnc9p"/></clipPath></defs><path class="g4vb9328x"/><g clip-path="url(#SVGau4PjdVX)"><path class="qwyk6tb3w"/></g><path class="ybpu7ygii"/><path class="b97cgachj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:contract"} {...others} />);
}

export default Component;
