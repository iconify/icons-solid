import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/x/x58j7vblb.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/v/v8lxsdbpl.css';
import '../../css/g/gs49debre.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="x58j7vblb"/></g><path class="g7faa2bnd"/><path class="v8lxsdbpl"/><path class="gs49debre"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:text-block-duotone"} {...others} />);
}

export default Component;
