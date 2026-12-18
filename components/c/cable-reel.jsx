import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y1b8qab0p.css';
import '../../css/h/havun4bca.css';
import '../../css/m/merju6bic.css';
import '../../css/l/l2eya5brj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="y1b8qab0p"/><circle class="havun4bca"/><circle class="merju6bic"/><line x1="10.5" x2="17.5" y1="15.75" y2="15.75"/><path class="l2eya5brj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cable-reel"} {...others} />);
}

export default Component;
