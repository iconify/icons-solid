import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i1mgxbc4v.css';
import '../../css/k/kevb38n8o.css';
import '../../css/u/u-h1a0bzr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i1mgxbc4v"/><path class="kevb38n8o"/><circle class="u-h1a0bzr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:blazer"} {...others} />);
}

export default Component;
