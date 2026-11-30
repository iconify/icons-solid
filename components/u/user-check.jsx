import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/s/s7vkn0d0n.css';
import '../../css/u/uo675im5b.css';
import '../../css/b/byew5wbfd.css';
import '../../css/r/rl2_6crqe.css';
import '../../css/q/q3b9hkbki.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGIJkXyIsB" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="s7vkn0d0n"/></mask><mask id="SVGkoh3sbWE" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><g mask="url(#SVGIJkXyIsB)"><path class="uo675im5b"/></g></mask></defs><g mask="url(#SVGkoh3sbWE)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVGIJkXyIsB)"><path class="byew5wbfd"/></g></g><g mask="url(#SVGIJkXyIsB)" transform="translate(-.664 -.664)scale(1.083)"><path class="rl2_6crqe"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="q3b9hkbki"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:user-check"} {...others} />);
}

export default Component;
