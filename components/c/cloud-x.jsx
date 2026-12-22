import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/k/k5_kdmbly.css';
import '../../css/b/bhyyg-iry.css';
import '../../css/t/t4ah9abkb.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGVz1BjdLZ" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="k5_kdmbly"/></mask></defs><g mask="url(#SVGVz1BjdLZ)"><path class="bhyyg-iry"/></g><path class="t4ah9abkb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:cloud-x"} {...others} />);
}

export default Component;
