import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bobzq2b4h.css';
import '../../css/p/phcxduv1v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bobzq2b4h"/><line x1="8" x2="16" y1="3.5" y2="3.5"/><path class="phcxduv1v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:test-pass"} {...others} />);
}

export default Component;
