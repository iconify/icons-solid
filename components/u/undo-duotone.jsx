import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lntmlsbgf.css';
import '../../css/a/al16w2cvh.css';
import '../../css/j/j6tc-lboc.css';
import '../../css/b/bsjwi-_4k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="lntmlsbgf"/><path class="al16w2cvh"/><path class="j6tc-lboc"/><path class="bsjwi-_4k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:undo-duotone"} {...others} />);
}

export default Component;
