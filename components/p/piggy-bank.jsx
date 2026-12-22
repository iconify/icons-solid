import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/slq55abfo.css';
import '../../css/q/qhczgeh0d.css';
import '../../css/q/qftqa5jul.css';
import '../../css/u/upv9nlb5d.css';
import '../../css/s/s_7zs2b-o.css';
import '../../css/n/nrlc0rbro.css';
import '../../css/c/ckvifdqrv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="slq55abfo"/><path class="qhczgeh0d"/><path class="qftqa5jul"/><path class="upv9nlb5d"/><path class="s_7zs2b-o"/><path class="nrlc0rbro"/><path class="ckvifdqrv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:piggy-bank"} {...others} />);
}

export default Component;
