import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xmm16nblf.css';
import '../../css/j/jm70z-2xc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="xmm16nblf"/><path class="jm70z-2xc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:lunge"} {...others} />);
}

export default Component;
