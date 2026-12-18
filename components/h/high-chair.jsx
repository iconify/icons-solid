import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qon1gmble.css';
import '../../css/b/bewp8mr5l.css';
import '../../css/d/dewu5-xaf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qon1gmble"/><rect class="bewp8mr5l"/><line x1="6.5" x2="12.5" y1="7.75" y2="7.75"/><path class="dewu5-xaf"/><line x1="6.75" x2="15.25" y1="17" y2="17"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:high-chair"} {...others} />);
}

export default Component;
