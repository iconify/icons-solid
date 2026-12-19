import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cx96xxbvv.css';
import '../../css/f/fmntz9yex.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cx96xxbvv"/><path class="fmntz9yex"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:previous"} {...others} />);
}

export default Component;
