import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/l/lb_zusz2z.css';
import '../../css/e/eqk015bxv.css';
import '../../css/u/uu5770aan.css';
import '../../css/e/eb0m-rb-x.css';
import '../../css/o/oq0n-jk-i.css';
import '../../css/x/x5yij-bkc.css';
import '../../css/m/m-enc8kuk.css';
import '../../css/q/q0e5xg2kv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="lb_zusz2z"/><path class="eqk015bxv"/><path class="uu5770aan wm-k"/><path class="eb0m-rb-x wm-a"/><path class="oq0n-jk-i wm-s"/><path class="x5yij-bkc"/><path class="m-enc8kuk"/><path class="q0e5xg2kv wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:whale"} {...others} />);
}

export default Component;
