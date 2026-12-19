import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/adgl2gbfe.css';
import '../../css/o/osuevgbrb.css';
import '../../css/k/k01ryfbek.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="adgl2gbfe"/><path class="osuevgbrb"/><path class="k01ryfbek"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:align-top-outline"} {...others} />);
}

export default Component;
