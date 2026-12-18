import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/a/aqcva-bqg.css';
import '../../css/r/rovyttbna.css';
import '../../css/f/frfd0qbqw.css';
import '../../css/j/jdzakjrlb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="aqcva-bqg"/><path class="rovyttbna"/><path class="frfd0qbqw"/><path class="jdzakjrlb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:mirroring-screen"} {...others} />);
}

export default Component;
