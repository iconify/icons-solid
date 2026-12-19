import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/onb2m-b8j.css';
import '../../css/y/yeey8bbrm.css';
import '../../css/k/k0q97i18w.css';
import '../../css/e/epptkhvcx.css';
import '../../css/r/rzkjfnbpj.css';
import '../../css/t/tgwawzbmz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="onb2m-b8j"/><path class="yeey8bbrm"/><path class="k0q97i18w"/><path class="epptkhvcx"/><path class="rzkjfnbpj"/><path class="tgwawzbmz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:convert-card-outline"} {...others} />);
}

export default Component;
