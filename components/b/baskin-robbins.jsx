import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d0ji5dbgj.css';
import '../../css/z/zs-o75v0h.css';

const viewBox = {"width":4167,"height":2350};
const content = `<path class="d0ji5dbgj"/><path class="zs-o75v0h"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:baskin-robbins"} {...others} />);
}

export default Component;
