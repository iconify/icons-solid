import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/ka1azfbog.css';
import '../../css/n/nvse__bpo.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ka1azfbog"/><path clip-rule="evenodd" class="nvse__bpo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:notification-bell-on-duo-stroke"} {...others} />);
}

export default Component;
