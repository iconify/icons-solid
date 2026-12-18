import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/redt7zt5v.css';
import '../../css/w/w4j-jn55o.css';
import '../../css/l/ls1bkwblp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="redt7zt5v"/><circle class="w4j-jn55o"/><path class="ls1bkwblp"/><line x1="5.5" x2="12.5" y1="16" y2="9"/><line x1="9" x2="18.5" y1="21" y2="11.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:gift-wrap"} {...others} />);
}

export default Component;
