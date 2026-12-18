import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/eahyoprdt.css';
import '../../css/n/n9b8c2b_x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="eahyoprdt"/><rect class="n9b8c2b_x"/><line x1="12" x2="12" y1="10.5" y2="13.5"/><line x1="10.5" x2="13.5" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:nurse-cap"} {...others} />);
}

export default Component;
