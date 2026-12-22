import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/c/cr7tm3b-c.css';
import '../../css/o/o8qlzubuo.css';
import '../../css/d/dralm5b7i.css';
import '../../css/q/q61a3ibil.css';
import '../../css/r/rl1agok8a.css';
import '../../css/i/ixusmp8_d.css';
import '../../css/q/qq4f0urex.css';
import '../../css/r/rj24dks_b.css';
import '../../css/v/vgwtbk0hn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="cr7tm3b-c"/><path class="o8qlzubuo"/><path class="dralm5b7i"/><path class="q61a3ibil"/><path class="rl1agok8a"/><path class="ixusmp8_d"/><path class="qq4f0urex"/><path class="rj24dks_b"/><path class="vgwtbk0hn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:cloud-drizzle"} {...others} />);
}

export default Component;
