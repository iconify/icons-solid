import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/etlr2dy8f.css';
import '../../css/a/adxoe-b9z.css';
import '../../css/a/aoid8kb0w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="etlr2dy8f"/><line x1="4.25" x2="8.75" y1="15" y2="15"/><path class="adxoe-b9z"/><path class="aoid8kb0w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:font-weight"} {...others} />);
}

export default Component;
