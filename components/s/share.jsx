import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/k/kvuir3b8j.css';
import '../../css/q/q-d6fb9lp.css';
import '../../css/l/l95nobb4k.css';
import '../../css/y/ym5frzb_h.css';
import '../../css/b/b8_ffe54h.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGjPbnsevL" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="kvuir3b8j"/></mask><mask id="SVGEmGvB8zQ" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="q-d6fb9lp"/></mask></defs><g mask="url(#SVGEmGvB8zQ)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVGjPbnsevL)"><path class="l95nobb4k"/></g></g><path transform="translate(-.664 -.664)scale(1.083)" class="ym5frzb_h"/><path transform="translate(-.664 -.664)scale(1.083)" class="b8_ffe54h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:share"} {...others} />);
}

export default Component;
