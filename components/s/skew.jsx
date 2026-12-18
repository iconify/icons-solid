import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/oc4494bbs.css';
import '../../css/e/elrot8bbp.css';
import '../../css/q/q1zoeachz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="oc4494bbs"/><line x1="9" x2="17.5" y1="4" y2="4"/><path class="elrot8bbp"/><line x1="15" x2="6.5" y1="20" y2="20"/><path class="q1zoeachz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:skew"} {...others} />);
}

export default Component;
