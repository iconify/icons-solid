import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xpn7_3bot.css';
import '../../css/h/h_8ocusat.css';
import '../../css/s/saee3heis.css';
import '../../css/i/izlowrb2j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="xpn7_3bot"/><path class="h_8ocusat"/><path class="saee3heis"/><path class="izlowrb2j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:thermometer-sun"} {...others} />);
}

export default Component;
