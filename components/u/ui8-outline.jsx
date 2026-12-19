import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fhqosm2um.css';
import '../../css/w/wxjc23zef.css';
import '../../css/n/nkrnsby2v.css';
import '../../css/z/ze8e2f71u.css';
import '../../css/o/ogdifhpna.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="fhqosm2um"/><path class="wxjc23zef"/><path class="nkrnsby2v"/><path class="ze8e2f71u"/><path class="ogdifhpna"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ui8-outline"} {...others} />);
}

export default Component;
