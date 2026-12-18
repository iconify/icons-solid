import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s1l1u5big.css';
import '../../css/w/wxb7t2bdm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="s1l1u5big"/><path class="wxb7t2bdm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:heart-duo-stroke"} {...others} />);
}

export default Component;
