import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x-z8n7bha.css';
import '../../css/d/dc4n8sbvy.css';
import '../../css/e/egae6-u1l.css';
import '../../css/e/erpvkhbin.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="x-z8n7bha"/><path class="dc4n8sbvy"/><path class="egae6-u1l"/><path class="erpvkhbin"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:sn-4x3"} {...others} />);
}

export default Component;
