import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yusqf1ftf.css';
import '../../css/t/tlo_xsu-a.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="yusqf1ftf"/><path class="tlo_xsu-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:crypto-currency-ethereum-solid"} {...others} />);
}

export default Component;
