import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/b/byzkibc2d.css';
import '../../css/v/vz90_0bsl.css';
import '../../css/w/whpz0cd9n.css';
import '../../css/v/vjwkmp6_b.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGReHLiQCo" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="byzkibc2d"/></mask></defs><g mask="url(#SVGReHLiQCo)" transform="translate(-.664 -.664)scale(1.083)"><path class="vz90_0bsl"/></g><g mask="url(#SVGReHLiQCo)" transform="translate(-.664 -.664)scale(1.083)"><path class="whpz0cd9n"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="vjwkmp6_b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:weight-scale"} {...others} />);
}

export default Component;
