import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e9-7-8-2z.css';
import '../../css/q/qparmibsf.css';
import '../../css/u/u640kac1e.css';
import '../../css/c/ccs1kmb8v.css';
import '../../css/g/gw7frccqd.css';
import '../../css/w/wbgsvczqr.css';
import '../../css/s/spg0v5bid.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="e9-7-8-2z"/><circle class="qparmibsf"/><circle class="u640kac1e"/><circle class="ccs1kmb8v"/><circle class="gw7frccqd"/><circle class="wbgsvczqr"/><path class="spg0v5bid"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:binary-tree"} {...others} />);
}

export default Component;
