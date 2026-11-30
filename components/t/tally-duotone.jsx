import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j1tvwejhn.css';
import '../../css/e/egxngrbff.css';
import '../../css/w/wfp4ppbhs.css';
import '../../css/r/r8ilyg-ko.css';
import '../../css/w/wlbbx-b1v.css';
import '../../css/r/r3faxubne.css';
import '../../css/t/t87ohzbeq.css';
import '../../css/f/fh8qvubus.css';
import '../../css/t/t3rq50btb.css';
import '../../css/p/phheenb4j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="j1tvwejhn"/><path class="egxngrbff"/><path class="wfp4ppbhs"/><path class="r8ilyg-ko"/><path class="wlbbx-b1v"/><path class="r3faxubne"/><path class="t87ohzbeq"/><path class="fh8qvubus"/><path class="t3rq50btb"/><path class="phheenb4j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:tally-duotone"} {...others} />);
}

export default Component;
