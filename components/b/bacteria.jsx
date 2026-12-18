import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dsl4n0b1p.css';
import '../../css/n/nkdbncgzp.css';
import '../../css/g/gx871ybbt.css';
import '../../css/j/j67wuzuxx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dsl4n0b1p"/><path class="nkdbncgzp"/><circle class="gx871ybbt"/><circle class="j67wuzuxx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bacteria"} {...others} />);
}

export default Component;
