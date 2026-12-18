import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/ztajx6bkd.css';
import '../../css/c/c_nsg19tw.css';
import '../../css/t/t1qbhcb_b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ztajx6bkd"/><path class="c_nsg19tw"/><path class="t1qbhcb_b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:wheelchair-duo-stroke"} {...others} />);
}

export default Component;
