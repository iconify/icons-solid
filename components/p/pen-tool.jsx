import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z38fyt7kj.css';
import '../../css/c/cfxjg5bht.css';
import '../../css/e/etoy27bpq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z38fyt7kj"/><line x1="12" x2="12" y1="3.5" y2="10.25"/><circle class="cfxjg5bht"/><rect class="etoy27bpq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pen-tool"} {...others} />);
}

export default Component;
