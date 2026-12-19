import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q4jw1c9az.css';
import '../../css/j/jym8czfuy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q4jw1c9az"/><path class="jym8czfuy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:transaction-minus"} {...others} />);
}

export default Component;
