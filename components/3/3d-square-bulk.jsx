import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wp2ktbc5e.css';
import '../../css/d/dv5pw8bok.css';
import '../../css/x/x52z77ejg.css';
import '../../css/f/f2nghlbib.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="wp2ktbc5e"/><path class="dv5pw8bok"/><path class="x52z77ejg"/><path class="f2nghlbib"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:3d-square-bulk"} {...others} />);
}

export default Component;
