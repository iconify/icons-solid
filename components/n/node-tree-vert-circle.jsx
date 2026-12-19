import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xyd9py0cw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xyd9py0cw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:node-tree-vert-circle"} {...others} />);
}

export default Component;
