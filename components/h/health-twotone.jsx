import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ub7m2lbtf.css';
import '../../css/p/pg9il9dfj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ub7m2lbtf"/><path class="pg9il9dfj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:health-twotone"} {...others} />);
}

export default Component;
