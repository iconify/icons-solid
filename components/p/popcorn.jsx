import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/s/sodbijbom.css';
import '../../css/o/ohem_d8pw.css';
import '../../css/k/kerwpisuk.css';
import '../../css/f/fl9q4gu4h.css';
import '../../css/l/lt6io5b1y.css';
import '../../css/l/l3m2-knyt.css';
import '../../css/n/nprh5tfdw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="sodbijbom wm-shadow"/><path class="ohem_d8pw wm-shadow"/><path class="kerwpisuk"/><path class="fl9q4gu4h"/><path class="lt6io5b1y"/><path class="l3m2-knyt"/><path class="nprh5tfdw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:popcorn"} {...others} />);
}

export default Component;
