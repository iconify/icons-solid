import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yfmtqikzh.css';
import '../../css/q/qtwkxdbjv.css';
import '../../css/a/aj579-pgr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yfmtqikzh"/><line x1="7.2" x2="3.63" y1="11.35" y2="9.28"/><line x1="6.62" x2="3.32" y1="14.29" y2="15.17"/><line x1="8.39" x2="7.04" y1="16.91" y2="19.25"/><line x1="13.75" x2="13" y1="10.37" y2="11.87"/><line x1="16.75" x2="16" y1="9.93" y2="11.43"/><path class="qtwkxdbjv"/><circle class="aj579-pgr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:shrimp"} {...others} />);
}

export default Component;
