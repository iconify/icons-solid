import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/odt00mbod.css';
import '../../css/a/aaymhlb8p.css';
import '../../css/s/s-p4unffj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="odt00mbod"/><line x1="7" x2="7" y1="14" y2="17.25"/><line x1="15.5" x2="15.5" y1="14" y2="17.25"/><line x1="3.5" x2="20.5" y1="17.25" y2="17.25"/><circle class="aaymhlb8p"/><circle class="s-p4unffj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:trojan-horse"} {...others} />);
}

export default Component;
