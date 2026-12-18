import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/se-uc8x7x.css';
import '../../css/y/ybufkabpo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="se-uc8x7x"/><circle class="ybufkabpo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chat-unread"} {...others} />);
}

export default Component;
