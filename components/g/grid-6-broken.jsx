import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mzxol-ozf.css';
import '../../css/d/dqmn0vb0t.css';
import '../../css/d/dmp3-17qh.css';
import '../../css/c/c9wiuybfl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mzxol-ozf"/><path class="dqmn0vb0t"/><path class="dmp3-17qh"/><path class="c9wiuybfl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-6-broken"} {...others} />);
}

export default Component;
