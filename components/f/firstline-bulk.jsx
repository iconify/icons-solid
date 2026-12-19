import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/avpsljb6n.css';
import '../../css/z/zmja77h_a.css';
import '../../css/p/p5yhjj79m.css';
import '../../css/t/tzlq30b-j.css';
import '../../css/v/vtmw2krhv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="avpsljb6n"/><path class="zmja77h_a"/><path class="p5yhjj79m"/><path class="tzlq30b-j"/><path class="vtmw2krhv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:firstline-bulk"} {...others} />);
}

export default Component;
