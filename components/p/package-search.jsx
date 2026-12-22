import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wizibla7k.css';
import '../../css/f/ffrq6eb1r.css';
import '../../css/g/g9-u-jbhz.css';
import '../../css/c/cofyof0_e.css';
import '../../css/j/jjj4vk10j.css';
import '../../css/o/oa6ck0bdr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="wizibla7k"/><path class="ffrq6eb1r"/><path class="g9-u-jbhz"/><path class="cofyof0_e"/><path class="jjj4vk10j"/><path class="oa6ck0bdr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:package-search"} {...others} />);
}

export default Component;
