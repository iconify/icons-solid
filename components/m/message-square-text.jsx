import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/gutxtml6i.css';
import '../../css/d/dyhbrquyp.css';
import '../../css/d/dwl4kq2iw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="gutxtml6i"/><path class="dyhbrquyp"/><path class="dwl4kq2iw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:message-square-text"} {...others} />);
}

export default Component;
