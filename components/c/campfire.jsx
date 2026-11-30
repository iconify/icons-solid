import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/k/ka84t0spf.css';
import '../../css/g/gyyo29byh.css';
import '../../css/w/w3oh71a7x.css';
import '../../css/w/w51knffoi.css';
import '../../css/p/pgzdtlb2n.css';
import '../../css/x/x5cusw1xt.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGhjsbRjpE" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="ka84t0spf"/></mask><mask id="SVGNGyqIdWL" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="gyyo29byh"/></mask></defs><g mask="url(#SVGNGyqIdWL)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVGhjsbRjpE)"><path class="w3oh71a7x"/></g></g><g mask="url(#SVGNGyqIdWL)" transform="translate(-.664 -.664)scale(1.083)"><path class="w51knffoi"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="pgzdtlb2n"/><path transform="translate(-.664 -.664)scale(1.083)" class="x5cusw1xt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:campfire"} {...others} />);
}

export default Component;
