import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o5__hii-l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="o5__hii-l"/><line x1="12" x2="12" y1="7.5" y2="16.5"/><line x1="12" x2="12" y1="19.25" y2="21"/><line x1="6.87" x2="5.64" y1="17.13" y2="18.36"/><line x1="4.75" x2="3" y1="12" y2="12"/><line x1="6.87" x2="5.64" y1="6.87" y2="5.64"/><line x1="12" x2="12" y1="4.75" y2="3"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:appearance"} {...others} />);
}

export default Component;
