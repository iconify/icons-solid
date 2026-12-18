import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/laqhzhfci.css';
import '../../css/h/hfqhpkbsv.css';
import '../../css/l/ltnvobcrk.css';
import '../../css/g/g4h0dg6wv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="laqhzhfci"/><rect class="hfqhpkbsv"/><rect class="ltnvobcrk"/><rect class="g4h0dg6wv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:dock"} {...others} />);
}

export default Component;
