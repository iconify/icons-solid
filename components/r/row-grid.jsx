import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hjrimdb0k.css';
import '../../css/n/nj5-45m0n.css';
import '../../css/u/uza_8ubkc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="hjrimdb0k"/><rect class="nj5-45m0n"/><rect class="uza_8ubkc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:row-grid"} {...others} />);
}

export default Component;
