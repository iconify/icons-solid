import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/ip8udf56i.css';
import '../../css/t/thibl6o-l.css';
import '../../css/b/bc3xhsfvv.css';
import '../../css/y/yofvkxtus.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ip8udf56i"/><path class="thibl6o-l"/><path class="bc3xhsfvv"/><path class="yofvkxtus"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:lock-keyhole"} {...others} />);
}

export default Component;
