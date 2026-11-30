import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rx_fmrb1d.css';
import '../../css/k/kl9jlxbqp.css';
import '../../css/t/tq4q6fbkz.css';
import '../../css/j/jj86x_bhm.css';
import '../../css/a/a6tpycbpp.css';
import '../../css/b/bxgn21bls.css';
import '../../css/g/gcalxb98a.css';
import '../../css/q/qtxvlht3c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="rx_fmrb1d"/><path class="kl9jlxbqp"/><path class="tq4q6fbkz"/><path class="jj86x_bhm"/><path class="a6tpycbpp"/><path class="bxgn21bls"/><path class="gcalxb98a"/><path class="qtxvlht3c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:yen-duotone"} {...others} />);
}

export default Component;
