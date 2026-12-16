import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/birw7sbpe.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k1hhh3sgw.css';
import '../../css/o/oqa_14bzb.css';
import '../../css/i/i0k_qebez.css';
import '../../css/p/p5wrtcb1s.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="birw7sbpe secondary"/><g class="dt0cm9dhy primary"><path class="k1hhh3sgw"/><path class="oqa_14bzb"/><path class="i0k_qebez"/><path class="p5wrtcb1s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:tablet-record-duo"} {...others} />);
}

export default Component;
