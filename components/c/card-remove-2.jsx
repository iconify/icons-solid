import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/n/njjdvjfth.css';
import '../../css/f/fcryw8b-k.css';
import '../../css/p/paa_c5b4i.css';
import '../../css/z/z9-oi4oel.css';
import '../../css/l/laqalru6i.css';
import '../../css/u/uz_wy8bys.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="njjdvjfth"/><path class="fcryw8b-k"/><path class="paa_c5b4i"/><path class="z9-oi4oel"/><path class="laqalru6i"/><path class="uz_wy8bys"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-remove-2"} {...others} />);
}

export default Component;
