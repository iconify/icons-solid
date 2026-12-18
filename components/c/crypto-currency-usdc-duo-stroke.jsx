import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/ewgoc1roz.css';
import '../../css/m/motu5gz9d.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ewgoc1roz"/><path class="motu5gz9d"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:crypto-currency-usdc-duo-stroke"} {...others} />);
}

export default Component;
