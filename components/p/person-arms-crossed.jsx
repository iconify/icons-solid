import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/da736cbqf.css';
import '../../css/h/hwjleevon.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="da736cbqf"/><path class="hwjleevon"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:person-arms-crossed"} {...others} />);
}

export default Component;
