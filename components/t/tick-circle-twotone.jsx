import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wvo7txbkg.css';
import '../../css/h/h28l4cbti.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wvo7txbkg"/><path class="h28l4cbti"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:tick-circle-twotone"} {...others} />);
}

export default Component;
