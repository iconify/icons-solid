import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y39lupb1i.css';
import '../../css/n/ni04xccuu.css';
import '../../css/a/abpbqzb9d.css';
import '../../css/u/unj7l_l_i.css';
import '../../css/y/yjb2h8fzk.css';
import '../../css/c/c7pashb-o.css';
import '../../css/u/uoee961up.css';
import '../../css/x/xrant9b7t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="y39lupb1i"/><rect class="ni04xccuu"/><circle class="abpbqzb9d"/><circle class="unj7l_l_i"/><circle class="yjb2h8fzk"/><circle class="c7pashb-o"/><circle class="uoee961up"/><circle class="xrant9b7t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:calculator"} {...others} />);
}

export default Component;
