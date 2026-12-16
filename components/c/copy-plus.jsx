import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/e/eznc5vbgh.css';
import '../../css/x/xfa_2oc5h.css';
import '../../css/z/zx8bbxbal.css';
import '../../css/c/c5b0y0tyz.css';
import '../../css/b/b5x9xi0bu.css';
import '../../css/p/pusl9jbgh.css';
import '../../css/s/s8w6z1bkp.css';
import '../../css/q/qegw8l0fk.css';
import '../../css/e/evdh8tv6o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="eznc5vbgh"/><path class="xfa_2oc5h"/><path class="wm-shine zx8bbxbal"/><path class="c5b0y0tyz wm-k"/><path class="b5x9xi0bu wm-a"/><path class="pusl9jbgh wm-s"/><path class="s8w6z1bkp"/><path class="qegw8l0fk"/><path class="evdh8tv6o wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:copy-plus"} {...others} />);
}

export default Component;
