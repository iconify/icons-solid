import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ik7apfbmt.css';
import '../../css/f/f_0itxfwx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ik7apfbmt"/><line x1="6.7" x2="4.25" y1="6.7" y2="4.25"/><line x1="17.3" x2="19.75" y1="17.3" y2="19.75"/><path class="f_0itxfwx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:muscle"} {...others} />);
}

export default Component;
