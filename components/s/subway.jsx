import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/tx621obkc.css';
import '../../css/d/dna_4ldbk.css';
import '../../css/g/gizt6bwpe.css';
import '../../css/l/lcf9vhbqw.css';
import '../../css/o/oaj3yyb3s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="tx621obkc"/><path class="dna_4ldbk"/><path class="gizt6bwpe"/><path class="lcf9vhbqw"/><path class="oaj3yyb3s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:subway"} {...others} />);
}

export default Component;
