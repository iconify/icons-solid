import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/f/f-gkwqbhf.css';
import '../../css/q/q8lol-bxa.css';
import '../../css/t/tuozfqb-m.css';
import '../../css/d/dzab4snmr.css';
import '../../css/e/ey8lhklok.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="f-gkwqbhf"/><path class="q8lol-bxa"/><path class="tuozfqb-m"/><path class="dzab4snmr"/><path class="ey8lhklok"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:house"} {...others} />);
}

export default Component;
