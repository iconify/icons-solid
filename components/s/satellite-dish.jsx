import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/chn0r34gv.css';
import '../../css/l/ljye92bid.css';
import '../../css/e/els9bbcbk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="chn0r34gv"/><line x1="11" x2="14.5" y1="10" y2="6.5"/><circle class="ljye92bid"/><path class="els9bbcbk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:satellite-dish"} {...others} />);
}

export default Component;
