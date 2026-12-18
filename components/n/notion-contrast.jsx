import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yu8bmt75o.css';
import '../../css/l/lktufvb-h.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="yu8bmt75o"/><path class="lktufvb-h"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:notion-contrast"} {...others} />);
}

export default Component;
