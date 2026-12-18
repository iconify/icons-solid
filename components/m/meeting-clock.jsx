import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mdd9rz7mo.css';
import '../../css/z/zopn6sbhm.css';
import '../../css/k/k2s72ewnm.css';
import '../../css/o/oyabwlbtb.css';
import '../../css/g/g7zg0tsjs.css';
import '../../css/g/g3n_6f1dd.css';
import '../../css/v/vvc-0gm3n.css';
import '../../css/a/am7e-zb7u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="mdd9rz7mo"/><path class="zopn6sbhm"/><circle class="k2s72ewnm"/><path class="oyabwlbtb"/><circle class="g7zg0tsjs"/><path class="g3n_6f1dd"/><line x1="5.5" x2="5.5" y1="15.25" y2="20.5"/><path class="vvc-0gm3n"/><path class="am7e-zb7u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:meeting-clock"} {...others} />);
}

export default Component;
