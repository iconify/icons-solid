import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yiks8rbky.css';
import '../../css/a/a5pp61bfx.css';
import '../../css/d/dmnwtybho.css';
import '../../css/j/jkpt-f00q.css';
import '../../css/g/g7y52kf4a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yiks8rbky"/><path class="a5pp61bfx"/><path class="dmnwtybho"/><path class="jkpt-f00q"/><path class="g7y52kf4a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-coin-twotone"} {...others} />);
}

export default Component;
