import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q8gjpwe1t.css';
import '../../css/c/cllzgtbgp.css';
import '../../css/b/b35b58bwk.css';
import '../../css/a/a3tbjqddt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q8gjpwe1t"/><path class="cllzgtbgp"/><circle class="b35b58bwk"/><circle class="a3tbjqddt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:shark"} {...others} />);
}

export default Component;
