import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mcv9-ibkg.css';
import '../../css/i/id927zb3e.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="mcv9-ibkg"/><path class="id927zb3e"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:ca-4x3"} {...others} />);
}

export default Component;
