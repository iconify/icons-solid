import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/w/wtcndd4-e.css';
import '../../css/n/n9-hux23b.css';
import '../../css/o/o5gzrebro.css';
import '../../css/n/nw94n431b.css';
import '../../css/l/l05t5tepk.css';
import '../../css/f/fap6z9bda.css';
import '../../css/m/miah8eszt.css';
import '../../css/n/nmeilfbws.css';
import '../../css/z/zx29c5wci.css';
import '../../css/b/b3274-bsh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="wtcndd4-e"/><path class="n9-hux23b wm-s"/><path class="o5gzrebro"/><path class="nw94n431b wm-shine"/><path class="l05t5tepk wm-k"/><path class="fap6z9bda wm-a"/><path class="miah8eszt wm-s"/><path class="nmeilfbws"/><path class="zx29c5wci"/><path class="b3274-bsh wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:camera-plus"} {...others} />);
}

export default Component;
