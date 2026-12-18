import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bkgbk7bzx.css';
import '../../css/q/qta37rrou.css';
import '../../css/o/opto_1bnm.css';
import '../../css/b/bd3z6hbgn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bkgbk7bzx"/><path class="qta37rrou"/><path class="opto_1bnm"/><path class="bd3z6hbgn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:water-cycle"} {...others} />);
}

export default Component;
