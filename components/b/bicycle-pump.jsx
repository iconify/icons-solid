import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f2uyzachn.css';
import '../../css/j/jqfuoubjj.css';
import '../../css/p/p-rf4eswd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="7.5" x2="16.5" y1="3.5" y2="3.5"/><line x1="12" x2="12" y1="3.5" y2="7"/><rect class="f2uyzachn"/><rect class="jqfuoubjj"/><path class="p-rf4eswd"/><line x1="19" x2="19" y1="6" y2="8.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bicycle-pump"} {...others} />);
}

export default Component;
