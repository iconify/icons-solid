import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/z/zq-gpf4rq.css';
import '../../css/j/jbnjhv1bi.css';
import '../../css/p/pz49pixuy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="zq-gpf4rq"/><path class="jbnjhv1bi"/><path class="pz49pixuy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:mail-star-2"} {...others} />);
}

export default Component;
