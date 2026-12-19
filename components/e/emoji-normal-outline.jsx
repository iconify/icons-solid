import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/s/skvdzbm-e.css';
import '../../css/a/ad0gtacjj.css';
import '../../css/x/xx4v_6s5d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="skvdzbm-e"/><path class="ad0gtacjj"/><path class="xx4v_6s5d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:emoji-normal-outline"} {...others} />);
}

export default Component;
