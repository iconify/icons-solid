import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vos71kh1h.css';
import '../../css/c/cyawgdbfv.css';
import '../../css/u/u7-m5lv8x.css';
import '../../css/g/gn_v41bky.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="vos71kh1h"/><path class="cyawgdbfv"/><path class="u7-m5lv8x"/><path class="gn_v41bky"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:ladder"} {...others} />);
}

export default Component;
