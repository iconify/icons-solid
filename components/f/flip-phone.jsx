import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/imjre-bst.css';
import '../../css/g/ghq1_6krx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="imjre-bst"/><line x1="14" x2="14" y1="5" y2="2.75"/><line x1="7" x2="17" y1="8" y2="8"/><rect class="ghq1_6krx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:flip-phone"} {...others} />);
}

export default Component;
