import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hkhfkulpd.css';
import '../../css/q/qx62ifapo.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hkhfkulpd"/><path class="qx62ifapo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:crypto-currency-solana-duo-stroke"} {...others} />);
}

export default Component;
