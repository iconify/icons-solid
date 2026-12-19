import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/ljdpf106r.css';
import '../../css/y/ys_3d24re.css';
import '../../css/r/rmccdy1jv.css';
import '../../css/p/palvg1b9f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ljdpf106r"/><path class="ys_3d24re"/><path class="rmccdy1jv"/><path class="palvg1b9f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:judge-outline"} {...others} />);
}

export default Component;
