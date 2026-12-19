import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x5sk-wbyi.css';
import '../../css/g/gn9og97vh.css';
import '../../css/g/g9tl8abyn.css';
import '../../css/p/pp1biabsj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="x5sk-wbyi"/><path class="gn9og97vh"/><path class="g9tl8abyn"/><path class="pp1biabsj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:box-remove-bulk"} {...others} />);
}

export default Component;
