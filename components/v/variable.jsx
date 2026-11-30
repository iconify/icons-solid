import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fb36_zv_d.css';
import '../../css/x/xm5xw61jq.css';
import '../../css/a/ajkm4g1km.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="fb36_zv_d"/><path class="xm5xw61jq"/><path class="ajkm4g1km"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:variable"} {...others} />);
}

export default Component;
