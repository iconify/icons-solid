import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/lq9q92bmg.css';
import '../../css/g/g9px5kbya.css';
import '../../css/l/l16fk_w9q.css';
import '../../css/d/dna_4ldbk.css';
import '../../css/q/qu52szbqf.css';
import '../../css/l/lcf9vhbqw.css';
import '../../css/o/oaj3yyb3s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="lq9q92bmg"/><path class="g9px5kbya"/><path class="l16fk_w9q"/><path class="dna_4ldbk"/><path class="qu52szbqf"/><path class="lcf9vhbqw"/><path class="oaj3yyb3s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bus-front"} {...others} />);
}

export default Component;
