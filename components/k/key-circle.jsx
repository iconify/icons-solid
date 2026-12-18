import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yna2q4b-d.css';
import '../../css/i/ibnyzrior.css';
import '../../css/l/lmzy1ss3v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yna2q4b-d"/><path class="ibnyzrior"/><path class="lmzy1ss3v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:key-circle"} {...others} />);
}

export default Component;
