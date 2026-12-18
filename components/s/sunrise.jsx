import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h090mwwtk.css';
import '../../css/p/pp54i94hx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h090mwwtk"/><line x1="2.75" x2="21.25" y1="19" y2="19"/><line x1="12" x2="12" y1="3" y2="9.5"/><path class="pp54i94hx"/><line x1="7.4" x2="6.34" y1="14.4" y2="13.34"/><line x1="16.6" x2="17.66" y1="14.4" y2="13.34"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sunrise"} {...others} />);
}

export default Component;
