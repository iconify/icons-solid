import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/ddvgu8bvv.css';
import '../../css/f/fb09w88jl.css';
import '../../css/m/mwbenibkj.css';
import '../../css/h/hzw-tcbkc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ddvgu8bvv"><path class="fb09w88jl"/><path class="mwbenibkj"/><path class="hzw-tcbkc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:message-square-remove"} {...others} />);
}

export default Component;
