import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x81wpss_c.css';
import '../../css/o/oilehsshz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x81wpss_c"/><path class="oilehsshz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:paperclip-plus"} {...others} />);
}

export default Component;
