import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c93ieeibo.css';
import '../../css/z/zl1a0q-ah.css';
import '../../css/v/vjn46e24b.css';
import '../../css/g/gtx0a685m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="c93ieeibo"/><path class="zl1a0q-ah"/><path class="vjn46e24b"/><path class="gtx0a685m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-search-bold"} {...others} />);
}

export default Component;
