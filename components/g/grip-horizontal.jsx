import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zvp78wb9k.css';
import '../../css/h/htszbdcbv.css';
import '../../css/r/rx5ynebox.css';
import '../../css/l/lr599ob-z.css';
import '../../css/v/vpf7fo44g.css';
import '../../css/b/b3wtbm18i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="zvp78wb9k"/><circle class="htszbdcbv"/><circle class="rx5ynebox"/><circle class="lr599ob-z"/><circle class="vpf7fo44g"/><circle class="b3wtbm18i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:grip-horizontal"} {...others} />);
}

export default Component;
