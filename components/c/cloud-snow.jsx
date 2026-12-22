import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/xfcnssbvw.css';
import '../../css/h/h3qjryb3l.css';
import '../../css/a/awhb9rt0b.css';
import '../../css/x/x_-wjcp9w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="xfcnssbvw"/><path class="h3qjryb3l"/><path class="awhb9rt0b"/><path class="x_-wjcp9w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:cloud-snow"} {...others} />);
}

export default Component;
