import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/to86d7e3m.css';
import '../../css/n/nwvs1cboq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="to86d7e3m"/><path class="nwvs1cboq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:apple"} {...others} />);
}

export default Component;
