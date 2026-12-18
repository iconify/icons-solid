import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y56fcx7dh.css';
import '../../css/t/tsx7qkbqo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="y56fcx7dh"/><line x1="8.5" x2="8.5" y1="14" y2="19.5"/><path class="tsx7qkbqo"/><line x1="12.95" x2="19.55" y1="15" y2="15"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:text-case"} {...others} />);
}

export default Component;
