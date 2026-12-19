import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v824qxp5i.css';
import '../../css/t/tq90izbzj.css';
import '../../css/v/vokr6-csm.css';
import '../../css/o/o_zxxfb2k.css';
import '../../css/q/qx4oeoiik.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="v824qxp5i"/><path class="tq90izbzj"/><path class="vokr6-csm"/><path class="o_zxxfb2k"/><path class="qx4oeoiik"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:designtools-bold"} {...others} />);
}

export default Component;
