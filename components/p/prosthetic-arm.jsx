import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vq6-qmvkr.css';
import '../../css/b/brrj06l9k.css';
import '../../css/c/cq6k9mfjt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="vq6-qmvkr"/><path class="brrj06l9k"/><circle class="cq6k9mfjt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:prosthetic-arm"} {...others} />);
}

export default Component;
