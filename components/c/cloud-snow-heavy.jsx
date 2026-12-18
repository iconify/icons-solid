import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/ddd1lvb-z.css';
import '../../css/s/sd--jxn3r.css';
import '../../css/y/yu9il7bdq.css';
import '../../css/a/aj_5kzb3p.css';
import '../../css/t/tc5aujbzy.css';
import '../../css/w/wif942bbx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ddd1lvb-z"/><circle class="sd--jxn3r"/><circle class="yu9il7bdq"/><circle class="aj_5kzb3p"/><circle class="tc5aujbzy"/><circle class="wif942bbx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cloud-snow-heavy"} {...others} />);
}

export default Component;
