import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rtum2dbvw.css';
import '../../css/u/u798lbctd.css';
import '../../css/l/lfpy78yzr.css';
import '../../css/w/wf1e7_b8x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="rtum2dbvw"/><circle class="u798lbctd"/><circle class="lfpy78yzr"/><path class="wf1e7_b8x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cassette"} {...others} />);
}

export default Component;
