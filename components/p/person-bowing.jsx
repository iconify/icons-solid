import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fbnpwsodw.css';
import '../../css/f/fztrr-tfe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="fbnpwsodw"/><path class="fztrr-tfe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:person-bowing"} {...others} />);
}

export default Component;
