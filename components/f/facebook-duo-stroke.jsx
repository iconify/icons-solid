import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vfj1v-xjn.css';
import '../../css/u/uq3b3jrsg.css';
import '../../css/p/pxs-ddbvh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vfj1v-xjn"/><path class="uq3b3jrsg"/><path class="pxs-ddbvh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:facebook-duo-stroke"} {...others} />);
}

export default Component;
