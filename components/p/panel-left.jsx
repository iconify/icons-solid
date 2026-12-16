import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/t/tpr7dxbcy.css';
import '../../css/y/yxq8c7uus.css';
import '../../css/p/piv7kq-sb.css';
import '../../css/f/f3_kuk6vb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="tpr7dxbcy wm-shadow"/><path class="wm-shadow yxq8c7uus"/><path class="piv7kq-sb"/><path class="f3_kuk6vb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:panel-left"} {...others} />);
}

export default Component;
