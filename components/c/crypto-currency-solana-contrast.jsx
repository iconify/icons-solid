import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/esk_9fbkp.css';
import '../../css/m/meeo42bju.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="esk_9fbkp"/><path class="meeo42bju"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:crypto-currency-solana-contrast"} {...others} />);
}

export default Component;
