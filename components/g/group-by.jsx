import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/igqnwnjlq.css';
import '../../css/k/kabuolbiw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="igqnwnjlq"/><line x1="9" x2="20.5" y1="5" y2="5"/><line x1="9" x2="16" y1="8.5" y2="8.5"/><path class="kabuolbiw"/><line x1="9" x2="20.5" y1="15.5" y2="15.5"/><line x1="9" x2="16" y1="19" y2="19"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:group-by"} {...others} />);
}

export default Component;
