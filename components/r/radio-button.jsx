import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t-7lz5bmz.css';
import '../../css/n/ngroj5bzb.css';
import '../../css/y/yphewc7qd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="t-7lz5bmz"/><circle class="ngroj5bzb"/><line x1="13.5" x2="20.5" y1="6.5" y2="6.5"/><circle class="yphewc7qd"/><line x1="13.5" x2="18.5" y1="17.5" y2="17.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:radio-button"} {...others} />);
}

export default Component;
