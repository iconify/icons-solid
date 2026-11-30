import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w6oxhybbx.css';
import '../../css/z/zwf2l9byu.css';
import '../../css/q/ql9w4rbqj.css';
import '../../css/t/trfp8ac-y.css';
import '../../css/k/kng8cebte.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="w6oxhybbx"/><path class="zwf2l9byu"/><path class="ql9w4rbqj"/><path class="trfp8ac-y"/><path class="kng8cebte"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:save-check-duotone"} {...others} />);
}

export default Component;
