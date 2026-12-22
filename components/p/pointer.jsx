import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/t801ktbdw.css';
import '../../css/w/w5ymqbc-p.css';
import '../../css/u/u7sch5bhh.css';
import '../../css/z/zjn_qxzmw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="t801ktbdw"/><path class="w5ymqbc-p"/><path class="u7sch5bhh"/><path class="zjn_qxzmw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:pointer"} {...others} />);
}

export default Component;
