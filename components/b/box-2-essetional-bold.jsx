import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n5c353b-c.css';
import '../../css/n/nvxi3vgia.css';
import '../../css/v/vak2aohpx.css';
import '../../css/r/rzlz5sbjy.css';
import '../../css/o/owl7jcbay.css';
import '../../css/c/c2pnt8b7s.css';
import '../../css/m/m3ctaib0g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="n5c353b-c"/><path class="nvxi3vgia"/><path class="vak2aohpx"/><path class="rzlz5sbjy"/><path class="owl7jcbay"/><path class="c2pnt8b7s"/><path class="m3ctaib0g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:box-2-essetional-bold"} {...others} />);
}

export default Component;
