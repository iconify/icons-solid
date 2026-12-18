import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rmr24lb9c.css';
import '../../css/s/sgit19u-y.css';
import '../../css/m/m9zkh0v4x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rmr24lb9c"/><path class="sgit19u-y"/><path class="m9zkh0v4x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:bowl"} {...others} />);
}

export default Component;
