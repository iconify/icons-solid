import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/t/te-6234vc.css';
import '../../css/r/r8kiguxos.css';
import '../../css/r/re9_e8bqp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="te-6234vc"/><path class="r8kiguxos"/><path class="re9_e8bqp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:more-horizontal"} {...others} />);
}

export default Component;
