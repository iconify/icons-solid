import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jz3aueb9n.css';
import '../../css/j/j2blrcb3s.css';
import '../../css/f/fu6x5wb-m.css';
import '../../css/b/btnjj_bne.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="jz3aueb9n"/><circle class="j2blrcb3s"/><circle class="fu6x5wb-m"/><path class="btnjj_bne"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:tr-4x3"} {...others} />);
}

export default Component;
