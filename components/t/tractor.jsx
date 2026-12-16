import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jtr85ccvy.css';
import '../../css/d/dg3n11bei.css';
import '../../css/g/gpdw777rw.css';
import '../../css/p/p78lt45qr.css';
import '../../css/i/i1gsfdcxi.css';
import '../../css/p/pbflgnbzv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="jtr85ccvy wm-k"/><rect class="dg3n11bei wm-k"/><path class="gpdw777rw wm-k"/><circle class="p78lt45qr wm-k"/><circle class="i1gsfdcxi wm-k"/><circle class="pbflgnbzv wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:tractor"} {...others} />);
}

export default Component;
