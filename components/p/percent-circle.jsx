import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vd4cu32sh.css';
import '../../css/b/btfg0oi0n.css';
import '../../css/a/adxa4pbcn.css';
import '../../css/a/a7x30-bpi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vd4cu32sh"/><path class="btfg0oi0n"/><path class="adxa4pbcn"/><path class="a7x30-bpi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:percent-circle"} {...others} />);
}

export default Component;
