import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p3g6yntis.css';
import '../../css/v/vgdfj-0zd.css';
import '../../css/m/mha7osbzn.css';
import '../../css/u/ulq6fub2n.css';
import '../../css/f/f2nghlbib.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="p3g6yntis"/><path class="vgdfj-0zd"/><path class="mha7osbzn"/><path class="ulq6fub2n"/><path class="f2nghlbib"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:3d-rotate-bold"} {...others} />);
}

export default Component;
