import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g9fh5bc3j.css';
import '../../css/q/q7qe77g2f.css';
import '../../css/x/x0971lbup.css';
import '../../css/u/u045w5bnz.css';
import '../../css/l/lnjz3abtl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="g9fh5bc3j"/><path class="q7qe77g2f"/><path class="x0971lbup"/><path class="u045w5bnz"/><path class="lnjz3abtl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:usd-coin-usdc"} {...others} />);
}

export default Component;
