import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ecgfme1ir.css';
import '../../css/q/q4kakhtyq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ecgfme1ir"/><path class="q4kakhtyq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:wallet-3"} {...others} />);
}

export default Component;
