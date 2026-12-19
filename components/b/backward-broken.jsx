import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/ru3edqb1g.css';
import '../../css/o/okyswhmlc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ru3edqb1g"/><path class="okyswhmlc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:backward-broken"} {...others} />);
}

export default Component;
