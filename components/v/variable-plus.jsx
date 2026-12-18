import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/enmrl_nyj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="enmrl_nyj"/><line x1="7.75" x2="11.75" y1="8" y2="12"/><line x1="11.75" x2="7.75" y1="8" y2="12"/><line x1="18.5" x2="18.5" y1="15" y2="20.5"/><line x1="15.75" x2="21.25" y1="17.75" y2="17.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:variable-plus"} {...others} />);
}

export default Component;
