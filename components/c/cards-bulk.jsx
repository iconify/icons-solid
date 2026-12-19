import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d-49qyztz.css';
import '../../css/l/l6xcs-bkv.css';
import '../../css/r/r6tnkbbcr.css';
import '../../css/k/k62cl7b7d.css';
import '../../css/h/hqmzcgbpr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="d-49qyztz"/><path class="l6xcs-bkv"/><path class="r6tnkbbcr"/><path class="k62cl7b7d"/><path class="hqmzcgbpr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cards-bulk"} {...others} />);
}

export default Component;
