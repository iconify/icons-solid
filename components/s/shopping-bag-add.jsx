import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/w/wimc5g-5g.css';
import '../../css/s/szcq0abbq.css';
import '../../css/l/lrdd_4f8h.css';
import '../../css/x/xvymcybwt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="wimc5g-5g"/><path class="szcq0abbq"/><path class="lrdd_4f8h"/><path class="xvymcybwt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:shopping-bag-add"} {...others} />);
}

export default Component;
