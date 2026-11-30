import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/y/y7trafb1p.css';
import '../../css/w/wt0bx5bio.css';
import '../../css/r/rcap5_pnf.css';
import '../../css/o/ofnzvmbnu.css';
import '../../css/o/ohy9g-vqh.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGCtVlndwF" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="y7trafb1p"/></mask><mask id="SVGrUJVub0a" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="wt0bx5bio"/></mask></defs><g mask="url(#SVGrUJVub0a)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVGCtVlndwF)"><path class="rcap5_pnf"/></g></g><path transform="translate(-.664 -.664)scale(1.083)" class="ofnzvmbnu"/><path transform="translate(-.664 -.664)scale(1.083)" class="ohy9g-vqh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:leaf"} {...others} />);
}

export default Component;
