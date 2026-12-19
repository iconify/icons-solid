import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l_oov6bpr.css';
import '../../css/k/k9yaaohqa.css';
import '../../css/f/ffuzi2s5g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l_oov6bpr"/><path class="k9yaaohqa"/><path class="ffuzi2s5g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sagittarius-twotone"} {...others} />);
}

export default Component;
