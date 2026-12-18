import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/aho6-kbub.css';
import '../../css/n/n2zmska9i.css';
import '../../css/l/ln47e6bve.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="aho6-kbub"/><rect class="n2zmska9i"/><circle class="ln47e6bve"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cash"} {...others} />);
}

export default Component;
