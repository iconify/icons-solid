import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l1elmqbnz.css';
import '../../css/q/qacpp6n-y.css';
import '../../css/p/pjdvedsrx.css';
import '../../css/c/cd5mfpgqy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l1elmqbnz"/><path class="qacpp6n-y"/><path class="pjdvedsrx"/><path class="cd5mfpgqy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ranking-support-like-question-broken"} {...others} />);
}

export default Component;
