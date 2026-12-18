import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pnd2rt8_q.css';
import '../../css/b/byb8j8b_s.css';
import '../../css/q/qn7x3zbcb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pnd2rt8_q"/><path class="byb8j8b_s"/><path class="qn7x3zbcb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:filter-vertical-duo-stroke"} {...others} />);
}

export default Component;
