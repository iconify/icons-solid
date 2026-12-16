import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/d/d3_kq194u.css';
import '../../css/v/vnvc7ob8w.css';
import '../../css/r/rbm41o1un.css';
import '../../css/j/jhrmpbbnu.css';
import '../../css/e/e78k15v9f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="d3_kq194u"/><path class="vnvc7ob8w wm-shine"/><path class="rbm41o1un wm-k"/><path class="jhrmpbbnu wm-a"/><path class="e78k15v9f wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:file-image"} {...others} />);
}

export default Component;
