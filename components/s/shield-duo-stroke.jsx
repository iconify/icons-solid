import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/v1fvvgbin.css';
import '../../css/l/l3j6icb_l.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="v1fvvgbin"/><path class="l3j6icb_l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:shield-duo-stroke"} {...others} />);
}

export default Component;
