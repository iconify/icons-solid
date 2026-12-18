import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f2pqn5bcc.css';
import '../../css/y/y7h_9h9tl.css';
import '../../css/w/wr2i5sbpr.css';
import '../../css/b/bbsp6hbpy.css';
import '../../css/f/fowo-6w1j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f2pqn5bcc"/><path class="y7h_9h9tl"/><path class="wr2i5sbpr"/><path class="bbsp6hbpy"/><path class="fowo-6w1j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:grid-square-2"} {...others} />);
}

export default Component;
