import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/r/r1uwh6byz.css';
import '../../css/u/ujpwggbrb.css';
import '../../css/y/y5fuaob3a.css';
import '../../css/l/lj-os3f0e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="r1uwh6byz wm-shadow"/><path class="ujpwggbrb wm-shadow"/><path class="y5fuaob3a"/><path class="lj-os3f0e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:banana"} {...others} />);
}

export default Component;
