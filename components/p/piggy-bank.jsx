import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/khvtnjbry.css';
import '../../css/x/xxv657bdq.css';
import '../../css/a/a__5bpixw.css';
import '../../css/u/upmj80f1o.css';
import '../../css/t/t-lr-6bbt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="khvtnjbry"/><path class="xxv657bdq"/><path class="a__5bpixw"/><path class="upmj80f1o"/><path class="t-lr-6bbt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:piggy-bank"} {...others} />);
}

export default Component;
