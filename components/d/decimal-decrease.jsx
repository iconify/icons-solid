import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/itx3qnt6r.css';
import '../../css/b/b9c-gibfl.css';
import '../../css/a/a7k_xbboi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="itx3qnt6r"/><path class="b9c-gibfl"/><line x1="17" x2="4.5" y1="17.5" y2="17.5"/><path class="a7k_xbboi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:decimal-decrease"} {...others} />);
}

export default Component;
