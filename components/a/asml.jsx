import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xf-d8mbgt.css';
import '../../css/h/hfez4aczj.css';

const viewBox = {"width":1065,"height":300};
const content = `<path class="xf-d8mbgt"/><path class="hfez4aczj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:asml"} {...others} />);
}

export default Component;
