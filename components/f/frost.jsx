import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jxv_uimvd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="12" x2="12" y1="15.75" y2="2.75"/><line x1="6.37" x2="17.63" y1="12.5" y2="6"/><line x1="6.37" x2="17.63" y1="6" y2="12.5"/><path class="jxv_uimvd"/><line x1="3" x2="21" y1="20" y2="20"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:frost"} {...others} />);
}

export default Component;
