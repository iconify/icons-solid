import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rghgx3b9g.css';
import '../../css/o/omscebbio.css';
import '../../css/h/hg4g2sbfz.css';
import '../../css/z/zjkjocgki.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="rghgx3b9g"/><path class="omscebbio"/><path class="hg4g2sbfz"/><path class="zjkjocgki"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:filter-add-outline"} {...others} />);
}

export default Component;
