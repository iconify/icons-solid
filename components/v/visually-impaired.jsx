import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/eoenbp1iq.css';
import '../../css/j/jwnmk421c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="eoenbp1iq"/><line x1="9.75" x2="9.25" y1="9.25" y2="14.75"/><path class="jwnmk421c"/><line x1="13.5" x2="18.5" y1="13.25" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:visually-impaired"} {...others} />);
}

export default Component;
