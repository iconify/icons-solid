import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jz3aueb9n.css';
import '../../css/x/x8gumnq1h.css';
import '../../css/v/vxuuswpzb.css';
import '../../css/l/l4t5o10ih.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="jz3aueb9n"/><circle class="x8gumnq1h"/><circle class="vxuuswpzb"/><path class="l4t5o10ih"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:tr-4x3"} {...others} />);
}

export default Component;
