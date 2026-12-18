import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/eq-ejpbou.css';
import '../../css/q/qz1xbobcz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="eq-ejpbou"/><path class="qz1xbobcz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:whatsapp-duo-stroke"} {...others} />);
}

export default Component;
