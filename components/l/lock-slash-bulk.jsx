import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qc5untb6j.css';
import '../../css/k/ko_a3il9l.css';
import '../../css/f/f-4zqobgj.css';
import '../../css/m/mlf1-zczo.css';
import '../../css/e/e4huvq9ck.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="qc5untb6j"/><path class="ko_a3il9l"/><path class="f-4zqobgj"/><path class="mlf1-zczo"/><path class="e4huvq9ck"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lock-slash-bulk"} {...others} />);
}

export default Component;
