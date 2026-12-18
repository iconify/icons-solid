import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/w/wimc5g-5g.css';
import '../../css/s/szcq0abbq.css';
import '../../css/i/irxfvxhct.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="wimc5g-5g"/><path class="szcq0abbq"/><path class="irxfvxhct"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:shopping-bag-check"} {...others} />);
}

export default Component;
