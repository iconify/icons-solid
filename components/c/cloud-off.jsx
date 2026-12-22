import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/y/y0aizs6rx.css';
import '../../css/b/bhyyg-iry.css';
import '../../css/h/hoxifobkz.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGDOzczbsd" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="y0aizs6rx"/></mask></defs><g mask="url(#SVGDOzczbsd)"><path class="bhyyg-iry"/></g><path class="hoxifobkz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:cloud-off"} {...others} />);
}

export default Component;
