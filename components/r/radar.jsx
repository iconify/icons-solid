import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/f/fqyfho74k.css';
import '../../css/t/tonma5b3k.css';
import '../../css/t/t5yxswapk.css';
import '../../css/v/vgl9q3w3w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="fqyfho74k"/><path class="tonma5b3k"/><path class="t5yxswapk"/><path class="vgl9q3w3w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:radar"} {...others} />);
}

export default Component;
