import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/a/a9p8q3b9l.css';
import '../../css/t/t8d92rsou.css';
import '../../css/a/a28qy_b-w.css';
import '../../css/t/to9rd8bqg.css';
import '../../css/g/g5c83kb1l.css';
import '../../css/s/s820mbb7w.css';
import '../../css/v/vbfoi-bij.css';
import '../../css/c/cuymrbcbu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGhl9iUbWZ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="a9p8q3b9l"/></mask><g mask="url(#SVGhl9iUbWZ)"><path class="t8d92rsou"/><path class="a28qy_b-w"/><path class="to9rd8bqg"/><path class="g5c83kb1l"/><path class="s820mbb7w"/></g><path class="vbfoi-bij"/><path class="cuymrbcbu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:clipboard-pen-line-filled"} {...others} />);
}

export default Component;
