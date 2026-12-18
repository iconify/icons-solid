import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bn36fpbcl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bn36fpbcl"/><line x1="9" x2="11" y1="11.5" y2="11.5"/><line x1="9" x2="11" y1="15" y2="15"/><line x1="13" x2="15" y1="18" y2="18"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:rain-gauge"} {...others} />);
}

export default Component;
