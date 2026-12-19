import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y-375jbgi.css';
import '../../css/r/ra9wwjwiv.css';
import '../../css/v/v6hw0_bwb.css';
import '../../css/m/mszpnob4b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="y-375jbgi"/><path class="ra9wwjwiv"/><path class="v6hw0_bwb"/><path class="mszpnob4b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wifi-bold"} {...others} />);
}

export default Component;
