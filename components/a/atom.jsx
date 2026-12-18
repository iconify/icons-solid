import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/f/f7twuubwe.css';
import '../../css/t/tz422e5fs.css';
import '../../css/f/f_i6e9kej.css';
import '../../css/b/baolcjriq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="f7twuubwe"/><path class="tz422e5fs"/><path class="f_i6e9kej"/><path class="baolcjriq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:atom"} {...others} />);
}

export default Component;
