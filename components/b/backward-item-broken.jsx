import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xl8yw1b3p.css';
import '../../css/n/n4kvwgnll.css';
import '../../css/w/wt97ycu9n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xl8yw1b3p"/><path class="n4kvwgnll"/><path class="wt97ycu9n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:backward-item-broken"} {...others} />);
}

export default Component;
