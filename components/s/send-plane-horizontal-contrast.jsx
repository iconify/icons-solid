import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kdgcaj--q.css';
import '../../css/y/ybzgufb4c.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kdgcaj--q"/><path class="ybzgufb4c"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:send-plane-horizontal-contrast"} {...others} />);
}

export default Component;
