import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/ca6k0cc6m.css';
import '../../css/u/uoqm1ozwc.css';
import '../../css/v/vuszj6osm.css';
import '../../css/u/u6x-xmiwi.css';
import '../../css/v/vv2fjy3wh.css';
import '../../css/q/qqyqqccfz.css';
import '../../css/a/a1a3ct7vu.css';
import '../../css/g/g7k0fjbri.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ca6k0cc6m"/><path class="uoqm1ozwc"/><path class="vuszj6osm"/><path class="u6x-xmiwi"/><path class="vv2fjy3wh"/><path class="qqyqqccfz"/><path class="a1a3ct7vu"/><path class="g7k0fjbri"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:driver-refresh-outline"} {...others} />);
}

export default Component;
