import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/egtd3gb6g.css';
import '../../css/n/nwoaauozl.css';
import '../../css/p/p9wc_ybid.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="egtd3gb6g"/><path class="nwoaauozl"/><path class="p9wc_ybid"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:crypto-currency-solana-solid"} {...others} />);
}

export default Component;
