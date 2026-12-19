import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zg0w87blo.css';
import '../../css/a/ayimttukz.css';
import '../../css/y/yvjdm_11i.css';
import '../../css/g/gnuadvb3n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="zg0w87blo"/><path class="ayimttukz"/><path class="yvjdm_11i"/><path class="gnuadvb3n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chart-3-outline"} {...others} />);
}

export default Component;
