import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/b2-7rmtdw.css';
import '../../css/a/aq1t7rb3c.css';
import '../../css/q/qmu_pwe3g.css';
import '../../css/e/ehwahacny.css';
import '../../css/f/f7_dydbuo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="b2-7rmtdw wm-shadow"/><path class="aq1t7rb3c"/><path class="qmu_pwe3g"/><path class="ehwahacny"/><path class="f7_dydbuo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:tv-minimal"} {...others} />);
}

export default Component;
