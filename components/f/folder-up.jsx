import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/a/a3ljklbqr.css';
import '../../css/a/axwtrubaf.css';
import '../../css/i/iwzh9qanb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="a3ljklbqr"/><path class="axwtrubaf"/><path class="iwzh9qanb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:folder-up"} {...others} />);
}

export default Component;
