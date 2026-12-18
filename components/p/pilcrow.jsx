import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/swdhm088x.css';
import '../../css/s/s36s730xf.css';
import '../../css/c/c8qz4oc-t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="swdhm088x"/><path class="s36s730xf"/><path class="c8qz4oc-t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:pilcrow"} {...others} />);
}

export default Component;
