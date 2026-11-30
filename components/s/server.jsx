import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/t/twj0xrb9u.css';
import '../../css/m/mraxgsb2k.css';
import '../../css/u/u7ompac8i.css';
import '../../css/a/a6a6w1h8x.css';
import '../../css/l/lklljvbjv.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGZ0zBobFW" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="twj0xrb9u"/></mask></defs><g mask="url(#SVGZ0zBobFW)"><path class="mraxgsb2k"/></g><path class="u7ompac8i"/><path class="a6a6w1h8x"/><path class="lklljvbjv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:server"} {...others} />);
}

export default Component;
