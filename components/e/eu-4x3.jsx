import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rv8_5g1qm.css';
import '../../css/s/s0n2a-kad.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="rv8_5g1qm"/><path class="s0n2a-kad"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:eu-4x3"} {...others} />);
}

export default Component;
