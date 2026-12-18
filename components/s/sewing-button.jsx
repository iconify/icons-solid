import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/p/pfpt48slt.css';
import '../../css/v/v0yqrxboo.css';
import '../../css/s/sex5_e2hp.css';
import '../../css/o/oma0t8bnj.css';
import '../../css/b/bytem0bis.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="m4l-9ybuj"/><circle class="pfpt48slt"/><circle class="v0yqrxboo"/><circle class="sex5_e2hp"/><circle class="oma0t8bnj"/><circle class="bytem0bis"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sewing-button"} {...others} />);
}

export default Component;
