import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/upjo_sbym.css';
import '../../css/c/csfi96wof.css';
import '../../css/x/xluo1acwd.css';
import '../../css/r/rzkjfnbpj.css';
import '../../css/t/tgwawzbmz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="upjo_sbym"/><path class="csfi96wof"/><path class="xluo1acwd"/><path class="rzkjfnbpj"/><path class="tgwawzbmz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:3d-rotate-outline"} {...others} />);
}

export default Component;
