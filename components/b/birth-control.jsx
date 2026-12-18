import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/j/juu4_qb6m.css';
import '../../css/a/aclg3zbxz.css';
import '../../css/h/hj8ty-bst.css';
import '../../css/j/je15d7khy.css';
import '../../css/k/kexaihbvp.css';
import '../../css/n/nsb84722f.css';
import '../../css/p/p32le3but.css';
import '../../css/g/gr7ngf23i.css';
import '../../css/d/dcgw77bis.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="m4l-9ybuj"/><circle class="juu4_qb6m"/><circle class="aclg3zbxz"/><circle class="hj8ty-bst"/><circle class="je15d7khy"/><circle class="kexaihbvp"/><circle class="nsb84722f"/><circle class="p32le3but"/><circle class="gr7ngf23i"/><circle class="dcgw77bis"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:birth-control"} {...others} />);
}

export default Component;
