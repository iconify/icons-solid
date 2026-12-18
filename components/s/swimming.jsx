import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cadd8dbgn.css';
import '../../css/d/duw-7ibiz.css';
import '../../css/n/n2eaop0bt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="cadd8dbgn"/><path class="duw-7ibiz"/><path class="n2eaop0bt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:swimming"} {...others} />);
}

export default Component;
