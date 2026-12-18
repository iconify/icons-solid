import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jtzp7rbiy.css';
import '../../css/i/i1t46rt8z.css';
import '../../css/s/sgkgbql0n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jtzp7rbiy"/><circle class="i1t46rt8z"/><circle class="sgkgbql0n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:doorbell"} {...others} />);
}

export default Component;
