import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p9rentzmr.css';
import '../../css/b/b--lwlfyo.css';
import '../../css/c/co-hy32nf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p9rentzmr"/><line x1="2.5" x2="18.5" y1="7.5" y2="7.5"/><circle class="b--lwlfyo"/><path class="co-hy32nf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:payment-methods"} {...others} />);
}

export default Component;
