import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k6vkg5dsh.css';
import '../../css/a/asrgn2fxs.css';
import '../../css/s/sact8nbpg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="k6vkg5dsh"/><path class="asrgn2fxs"/><path class="sact8nbpg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:24-support-outline"} {...others} />);
}

export default Component;
