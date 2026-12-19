import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rwe3ccl1g.css';
import '../../css/l/lz7x-1b2u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rwe3ccl1g"/><path class="lz7x-1b2u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shapes-broken"} {...others} />);
}

export default Component;
