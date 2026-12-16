import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/j/jzc90qbcb.css';
import '../../css/o/o4wyljb_a.css';
import '../../css/k/k1ct-n3mr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="jzc90qbcb"/><path class="o4wyljb_a"/><path class="k1ct-n3mr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"hugeicons:contact-01"} {...others} />);
}

export default Component;
