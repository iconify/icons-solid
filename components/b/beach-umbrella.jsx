import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/dnpehwbzg.css';
import '../../css/q/qdwyzqbet.css';
import '../../css/j/jzjr1kc0u.css';
import '../../css/t/tsw4uqbky.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGP8hqAdtO" clipPathUnits="userSpaceOnUse"><path class="dnpehwbzg"/></clipPath></defs><path transform="translate(-.664 -.664)scale(1.083)" class="qdwyzqbet"/><g clip-path="url(#SVGP8hqAdtO)" transform="translate(-.664 -.664)scale(1.083)"><path class="jzjr1kc0u"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="tsw4uqbky"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:beach-umbrella"} {...others} />);
}

export default Component;
