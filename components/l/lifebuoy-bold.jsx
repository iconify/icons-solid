import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x2wskpb1w.css';
import '../../css/q/qszi1na1p.css';
import '../../css/k/k0vh27twi.css';
import '../../css/h/hdo4hbski.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="x2wskpb1w"/><path class="qszi1na1p"/><path class="k0vh27twi"/><path class="hdo4hbski"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lifebuoy-bold"} {...others} />);
}

export default Component;
