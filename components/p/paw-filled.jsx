import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l1skfmb7t.css';
import '../../css/z/zthpgcm6v.css';
import '../../css/u/ukcroacog.css';
import '../../css/w/w0e8msb3u.css';
import '../../css/z/zkwe7db6m.css';
import '../../css/q/q-_ckfbcu.css';
import '../../css/z/zg36odb_k.css';
import '../../css/v/vb7ys7bzs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="l1skfmb7t"/><path class="zthpgcm6v"/><path class="ukcroacog"/><path class="w0e8msb3u"/><path class="zkwe7db6m"/><path class="q-_ckfbcu"/><path class="zg36odb_k"/><path class="vb7ys7bzs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:paw-filled"} {...others} />);
}

export default Component;
