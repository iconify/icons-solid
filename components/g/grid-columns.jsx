import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yirxaabex.css';
import '../../css/f/fowo-6w1j.css';
import '../../css/w/wr2i5sbpr.css';
import '../../css/b/bbsp6hbpy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yirxaabex"/><path class="fowo-6w1j"/><path class="wr2i5sbpr"/><path class="bbsp6hbpy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:grid-columns"} {...others} />);
}

export default Component;
