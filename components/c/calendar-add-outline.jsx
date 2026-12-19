import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ehv63zb4k.css';
import '../../css/k/kuwdtqbjv.css';
import '../../css/n/ne2kmfbxa.css';
import '../../css/l/lovhgvfuw.css';
import '../../css/d/ddto9_ymx.css';
import '../../css/s/sy5peybxn.css';
import '../../css/f/ft-70-bre.css';
import '../../css/w/wy9ei294b.css';
import '../../css/x/x2mosyr3c.css';
import '../../css/g/ggj46ebud.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ehv63zb4k"/><path class="kuwdtqbjv"/><path class="ne2kmfbxa"/><path class="lovhgvfuw"/><path class="ddto9_ymx"/><path class="sy5peybxn"/><path class="ft-70-bre"/><path class="wy9ei294b"/><path class="x2mosyr3c"/><path class="ggj46ebud"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:calendar-add-outline"} {...others} />);
}

export default Component;
