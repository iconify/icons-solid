import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kko8gzbgq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kko8gzbgq"/><line x1="11.5" x2="11.5" y1="4" y2="10"/><line x1="6" x2="3" y1="5.5" y2="4"/><line x1="6" x2="3" y1="8.5" y2="10"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:barcode-scanner"} {...others} />);
}

export default Component;
