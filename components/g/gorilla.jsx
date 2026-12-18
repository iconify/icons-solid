import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qjz35v_-q.css';
import '../../css/d/dodgqff0r.css';
import '../../css/l/lgjsw_bjh.css';
import '../../css/l/lx2g12brl.css';
import '../../css/q/q52wgu2lo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qjz35v_-q"/><path class="dodgqff0r"/><circle class="lgjsw_bjh"/><circle class="lx2g12brl"/><path class="q52wgu2lo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:gorilla"} {...others} />);
}

export default Component;
