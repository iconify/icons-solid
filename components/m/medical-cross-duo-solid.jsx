import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xaq3h3gkh.css';
import '../../css/h/hfwh-jnpg.css';
import '../../css/e/efgx3_bjt.css';
import '../../css/g/g8_g-ct9f.css';
import '../../css/h/h5-x6i2sc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xaq3h3gkh"/><path class="hfwh-jnpg"/><path class="efgx3_bjt"/><path class="g8_g-ct9f"/><path class="h5-x6i2sc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:medical-cross-duo-solid"} {...others} />);
}

export default Component;
