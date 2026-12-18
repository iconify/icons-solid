import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cslnf07ql.css';
import '../../css/x/xv79v9b_z.css';
import '../../css/o/o0ulyqntw.css';
import '../../css/u/u44itub1t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cslnf07ql"/><path class="xv79v9b_z"/><path class="o0ulyqntw"/><path class="u44itub1t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:gas-station"} {...others} />);
}

export default Component;
