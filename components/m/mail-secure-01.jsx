import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/o/otu34gkmj.css';
import '../../css/n/ne2h_g10o.css';
import '../../css/j/jpv4lg61x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="otu34gkmj"/><path class="ne2h_g10o"/><path class="jpv4lg61x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"hugeicons:mail-secure-01"} {...others} />);
}

export default Component;
