import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gciwe_b7d.css';
import '../../css/f/fp0ye6m-n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gciwe_b7d"/><path class="fp0ye6m-n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-octagon-broken"} {...others} />);
}

export default Component;
