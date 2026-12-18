import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cmmg307ey.css';
import '../../css/n/n8eb0i69z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="cmmg307ey"/><path class="n8eb0i69z"/><line x1="2.5" x2="18.5" y1="11.5" y2="11.5"/><line x1="5.5" x2="8.5" y1="16.5" y2="16.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:credit-cards"} {...others} />);
}

export default Component;
