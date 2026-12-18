import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l-kp94boo.css';
import '../../css/v/v0yqrxboo.css';
import '../../css/o/oma0t8bnj.css';
import '../../css/s/sex5_e2hp.css';
import '../../css/b/bytem0bis.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l-kp94boo"/><circle class="v0yqrxboo"/><circle class="oma0t8bnj"/><circle class="sex5_e2hp"/><circle class="bytem0bis"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:symbol-namespace"} {...others} />);
}

export default Component;
