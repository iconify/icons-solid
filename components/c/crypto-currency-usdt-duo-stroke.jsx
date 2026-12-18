import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/e-x3usbaq.css';
import '../../css/u/u0r5mc24h.css';
import '../../css/k/ko4kiwbzx.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="e-x3usbaq"/><path class="u0r5mc24h"/><path class="ko4kiwbzx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:crypto-currency-usdt-duo-stroke"} {...others} />);
}

export default Component;
