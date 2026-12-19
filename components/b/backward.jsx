import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/ru3edqb1g.css';
import '../../css/k/kj-6x7bif.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ru3edqb1g"/><path class="kj-6x7bif"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:backward"} {...others} />);
}

export default Component;
