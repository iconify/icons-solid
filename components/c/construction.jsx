import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qd975-b9c.css';
import '../../css/b/bdsp42b6f.css';
import '../../css/y/yzsflqmfw.css';
import '../../css/c/cy9ot2blh.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGrSZBqe0v" clipPathUnits="userSpaceOnUse"><path class="qd975-b9c"/></clipPath></defs><path class="bdsp42b6f"/><g clip-path="url(#SVGrSZBqe0v)"><path class="yzsflqmfw"/></g><path class="cy9ot2blh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:construction"} {...others} />);
}

export default Component;
