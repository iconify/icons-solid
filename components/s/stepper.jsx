import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wjdxlc6cl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="wjdxlc6cl"/><line x1="5.5" x2="9" y1="12" y2="12"/><line x1="15" x2="18.5" y1="12" y2="12"/><line x1="16.75" x2="16.75" y1="10.25" y2="13.75"/><line x1="12" x2="12" y1="6.5" y2="17.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:stepper"} {...others} />);
}

export default Component;
