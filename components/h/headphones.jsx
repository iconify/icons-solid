import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/h/hauikwtcz.css';
import '../../css/u/u-v4u17vj.css';
import '../../css/l/l4255_zuw.css';
import '../../css/w/w4nu83b2j.css';
import '../../css/l/lf5swhbnx.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGqg1kEbhB" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="hauikwtcz"/></mask><mask id="SVGYdHameae" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="u-v4u17vj"/></mask></defs><g mask="url(#SVGYdHameae)"><g mask="url(#SVGqg1kEbhB)"><path class="l4255_zuw"/></g></g><g mask="url(#SVGYdHameae)"><path class="w4nu83b2j"/></g><path class="lf5swhbnx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:headphones"} {...others} />);
}

export default Component;
