import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/j/jzc90qbcb.css';
import '../../css/o/o4wyljb_a.css';
import '../../css/z/zzl9ite2s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="jzc90qbcb"/><path class="o4wyljb_a"/><path class="zzl9ite2s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"hugeicons:contact-02"} {...others} />);
}

export default Component;
