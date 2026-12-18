import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/ddvgu8bvv.css';
import '../../css/f/fb09w88jl.css';
import '../../css/h/h13ixubxc.css';
import '../../css/z/zxc-nmbol.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ddvgu8bvv"><path class="fb09w88jl"/><path class="h13ixubxc"/><path class="zxc-nmbol"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:message-square-add"} {...others} />);
}

export default Component;
