import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qbm9ivblo.css';
import '../../css/k/klkzuyb8n.css';
import '../../css/a/ahudp3b3a.css';
import '../../css/n/niybcgcgj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="qbm9ivblo"/><path class="klkzuyb8n"/><circle class="ahudp3b3a"/><path class="niybcgcgj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:address-book"} {...others} />);
}

export default Component;
