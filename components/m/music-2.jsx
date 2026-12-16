import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/l/lmwx2op8z.css';
import '../../css/w/wq5wtyrgc.css';
import '../../css/f/fvt7f2b3w.css';
import '../../css/b/b2--pz29k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="lmwx2op8z"/><path class="wm-shine wq5wtyrgc"/><path class="fvt7f2b3w"/><path class="b2--pz29k wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:music-2"} {...others} />);
}

export default Component;
