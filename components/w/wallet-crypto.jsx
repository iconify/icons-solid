import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l3pkqlbtc.css';
import '../../css/f/f62w_dbds.css';
import '../../css/u/ui56xqgkr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l3pkqlbtc"/><path class="f62w_dbds"/><path class="ui56xqgkr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:wallet-crypto"} {...others} />);
}

export default Component;
