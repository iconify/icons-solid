import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/a/abfq7rv6m.css';
import '../../css/t/tdcesmbkx.css';
import '../../css/e/ejolcjbze.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="abfq7rv6m"/><path class="tdcesmbkx"/><path class="ejolcjbze"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:reply-all"} {...others} />);
}

export default Component;
