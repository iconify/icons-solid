import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/ijh4i6bzd.css';
import '../../css/i/i_4_gg7lo.css';
import '../../css/h/hjvrocclz.css';
import '../../css/b/bpoagmcxg.css';
import '../../css/r/r_53hjbmq.css';
import '../../css/p/pchhkhnvm.css';
import '../../css/w/wrv259mud.css';
import '../../css/x/xp407ffas.css';
import '../../css/b/bqc8vew8z.css';
import '../../css/y/ytpc754-u.css';
import '../../css/h/h8137lssx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ijh4i6bzd"/><path class="i_4_gg7lo"/><path class="hjvrocclz"/><path class="bpoagmcxg"/></g><path class="r_53hjbmq"/><path class="pchhkhnvm"/><path class="wrv259mud"/><path class="xp407ffas"/><path class="bqc8vew8z"/><path class="ytpc754-u"/><path class="h8137lssx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:pen-add-duotone"} {...others} />);
}

export default Component;
