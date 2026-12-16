import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/k/kgr9m0bmi.css';
import '../../css/m/m5-kqpbxt.css';
import '../../css/j/j0pz0qboe.css';
import '../../css/r/rbm41o1un.css';
import '../../css/r/rfpfzpb-v.css';
import '../../css/h/hhap0acys.css';
import '../../css/v/vj8tr0k0z.css';
import '../../css/j/jq_krbbjl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="kgr9m0bmi"/><path class="m5-kqpbxt"/><path class="j0pz0qboe wm-shine"/><path class="rbm41o1un wm-k"/><path class="rfpfzpb-v wm-a"/><path class="hhap0acys"/><path class="vj8tr0k0z"/><path class="jq_krbbjl wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:file-x"} {...others} />);
}

export default Component;
