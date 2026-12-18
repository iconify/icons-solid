import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jvmy4sbju.css';
import '../../css/e/ejxwcs26g.css';
import '../../css/d/d6dgj9bcy.css';
import '../../css/b/bs57nkbkc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jvmy4sbju"/><path class="ejxwcs26g"/><circle class="d6dgj9bcy"/><line x1="7.83" x2="3.5" y1="4.68" y2="8"/><line x1="12.75" x2="12.75" y1="16" y2="20.75"/><path class="bs57nkbkc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:stork"} {...others} />);
}

export default Component;
