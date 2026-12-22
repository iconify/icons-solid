import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/t8k80ha8a.css';
import '../../css/c/cz8az0bqs.css';
import '../../css/k/k8p3e8bed.css';
import '../../css/x/xmfcjwk8m.css';
import '../../css/b/bnmbzhbeh.css';
import '../../css/x/xhg4ajxak.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="t8k80ha8a"/><path class="cz8az0bqs"/><path class="k8p3e8bed"/><path class="xmfcjwk8m"/><path class="bnmbzhbeh"/><path class="xhg4ajxak"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:combine"} {...others} />);
}

export default Component;
