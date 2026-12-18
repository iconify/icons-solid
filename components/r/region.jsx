import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p35ubbbym.css';
import '../../css/z/z3w18cbdh.css';
import '../../css/x/xhx6pfbaq.css';
import '../../css/i/igrfgna9j.css';
import '../../css/j/jxvcoac0h.css';
import '../../css/s/sov632box.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p35ubbbym"/><circle class="z3w18cbdh"/><circle class="xhx6pfbaq"/><circle class="igrfgna9j"/><circle class="jxvcoac0h"/><circle class="sov632box"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:region"} {...others} />);
}

export default Component;
