import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t230j0b7a.css';
import '../../css/l/lqj-wtx2s.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="t230j0b7a"/><path class="lqj-wtx2s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:nasdash"} {...others} />);
}

export default Component;
