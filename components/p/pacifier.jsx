import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f2-unm56h.css';
import '../../css/q/qvfuwcsgi.css';
import '../../css/u/u53xnrbzn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="f2-unm56h"/><path class="qvfuwcsgi"/><path class="u53xnrbzn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pacifier"} {...others} />);
}

export default Component;
