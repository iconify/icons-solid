import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xv-va0bxn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xv-va0bxn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:node-tree-diagram-2"} {...others} />);
}

export default Component;
