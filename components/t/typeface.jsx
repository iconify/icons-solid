import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u3cxzab-c.css';
import '../../css/p/puyg49bex.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u3cxzab-c"/><line x1="4.2" x2="10.8" y1="15" y2="15"/><circle class="puyg49bex"/><line x1="20.25" x2="20.25" y1="14" y2="19.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:typeface"} {...others} />);
}

export default Component;
