import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bi12bsetm.css';
import '../../css/b/bwmb-18ir.css';
import '../../css/c/cq8ecy7ue.css';
import '../../css/h/h455-_b3h.css';

const viewBox = {"width":135,"height":31};
const content = `<g class="bi12bsetm"><path class="bwmb-18ir"/><path class="cq8ecy7ue"/><path class="h455-_b3h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:maersk"} {...others} />);
}

export default Component;
