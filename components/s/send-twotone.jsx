import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y7mc6fb9i.css';
import '../../css/p/pz3qjqy_z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y7mc6fb9i"/><path class="pz3qjqy_z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:send-twotone"} {...others} />);
}

export default Component;
